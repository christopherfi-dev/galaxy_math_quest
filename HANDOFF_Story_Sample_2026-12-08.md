# Handoff: the story sample builder, 8 December 2026

**For:** the story sample builder (a new thread).
**From:** the main thread (`session_0175gYCWiETTR8dvt8EJ3WSL`, branch `claude/charming-darwin-bm6rjs`).
**Your branch:** `claude/story-sample-2026-12-08`, made from the work branch `claude/charming-darwin-bm6rjs`.
**You build:** version **125**, for the **preview only**. The main thread reviews it and puts it on the preview. Marc plays it there.

---

## 0. The line that starts you

> You are the story sample builder for Galaxy Math Quest. Read CLAUDE.md, then HANDOFF_Story_Sample_2026-12-08.md, and do what it says.

## 1. Why this job exists

Marc, 8 December, about the whole game: our lines read like instructions, not a story. "The math is just part of the story hidden within the story."

He gave the warmth job on Tally Station as his example: "That's a good task, but I don't understand why we're doing it." His version:
- the Captain says we can't start, something is messing with the power;
- "You need to go find the power room. Tell me what you see";
- you report back by radio;
- then she says one of the rooms is using too much power, draining it and overheating;
- "You can figure out what room that is. Go to the different rooms and find the different temperatures. If you're not sure where to go, ask me";
- and "multiple-choice options to talk to people... similar to Skyrim."

On touching things, Marc said:
- **KIS station:** "you touch something then afterwards you have to go use it as well and that isn't really user-friendly... a button: do you want to use this now?"
- **Tally Station:** "look under the bed: nothing's there. Look behind the bed... nothing's there... too obvious and still not very fun."
- **On the old design:** "2023 is not the gospel."

**His decisions (8 December, "I agree"):**
- **Touching things, A.** One tap does the natural thing. At most two buttons, and only where the thing invites it, in its own verb. "Use the wrench on it?" when the child carries what fits. Hints in the picture and the words come first.
- **Start with one sample.** Rebuild the warmth job his way, with talking choices, as one sample on the preview. He plays it before anything else changes.

**Read these before you build:**
- `CLAUDE.md`.
- `proposals/GMQ_Storytelling_Audit_v1_2026-12-08.md`:
  - §6e, the ten writing rules;
  - §7a, before and after;
  - §7b point 1, the voice;
  - §7c-bis, the warmth job;
  - §7c-ter, touching things;
  - §7c-quater, Nok's door slip.

**The game file is big.** `prototypes/kis_station_sketch.html` has about 13,500 lines. Search it; don't read it whole.
- **The warmth job (J4):** search `J4, the warmth chart`, `tjJ2Win`, `tjLever`, `tNext`.
- **Tally taps:** search `function tChoices`, `function tLookAt`, `TSECRET`, `TNOTHING`, `function tChief`, `function tPowerBack`, `TVIS`.
- **KIS station:** search `const DO`, `vent:`, `locker:`, `FOCUS`.

---

## 2. Who writes the lines

**The main thread wrote every new line a child reads.** They are in section 4. Use them word for word.

If you need a line that isn't there:
- write it;
- mark it in the code with `/* DRAFT line: main thread to check */`;
- list it in your report.

This is the point of the sample: a builder builds, and the story lines come from one voice. **Never write a job ask, help or feedback line of your own without marking it as a draft.**

---

## 3. What to build (version 125, preview only)

### Part A. The warmth job (J4), told as a story

1. **The ask** (at J2's win, in `tjJ2Win`).
   - Keep Mission Control's first two sentences about the month.
   - Replace everything from "Now, Cadet, the station itself" with lines A1 and A2.
   - The old speech goes: the list of five rooms, "Make a chart", and "That is where the stuck heater is" (that last one gave the answer's place away).
2. **The Power Room shows the problem.** A tap on the board or the gauges, before the fix, opens a **close-up of the power board, drawn by the game, filling the picture** (CLAUDE.md: the picture shows the task). It shows:
   - the big gauge's needle sinking slowly, wobbling, and sinking again (moving);
   - a row of small lights, all a dim green but one, which is red and pulses like a heartbeat;
   - under each light, a name plate, dark;
   - at the board's edge, a curl of paper behind the board. This is the hint for the station plan, a `TSECRET` find. Its button is "Look behind the board".
   - **Nothing in it says which room is stuck.** Which light is red must not match a room the child could work out. Either keep the same light for every seed, or choose one with no link to the stuck room. Say which you did.
   - After the power is back, the board is J5's board, as now.
   - J5's close-up shows room names. The pre-fix close-up must not.
3. **The report** goes by radio (Part B). Report choices appear only for what the child has seen:
   - the needle and the red light, once the close-up has been opened;
   - "the lever won't stay up", once the child has pulled it.
   - The diagnosis (A5, A6) comes only with the red-light report.
4. **The hunt.** The thermometers, the notes, the chart and the dials work as now.
   - **Same numbers:** `sNums` and its seeds are unchanged.
   - New lines: Mission Control's word at the first note (A7); a dial tried before the chart is right (A8); the chart wrong and right (A9, A10); the fix (A11); the lever (A12 to A14).
5. **Hot or cold.** The number rule makes the stuck room too hot or too cold (Food Storage is always too hot). Keep both.
   - The lines say a room's "warmth unit" is stuck on full and overheating from working so hard. So both cases fit Marc's "it's overheating".
   - Marc has been told this choice.
6. **The examples done together stay as they are.** Marc has not yet decided whether examples come first or after a miss. This includes the reports example.

### Part B. Talking with choices

1. **"Call Mission Control"**: a button on the desk (side panel), everywhere on Tally Station.
   - It opens 2 to 4 things to say, as buttons, plus "Goodbye". Each is answered in her voice (section 4, table B).
   - The choices change with the story.
   - A choice already answered can be asked again (children forget). It sits after the new ones.
   - Typed "call", "radio", "call mission control" open the same menu.
2. **Talk with Chief Nok.** A tap on her (or typed "talk to nok") gives her words, then 2 to 4 choices (table C).
   - Her gift buttons ("Give her the cocoa"...) stay. Together with the choices, keep a screen to at most 5 buttons. If more are possible, show the gifts first: they are what the child came to do.
3. **Rules:**
   - No choice ever gives an answer away.
   - Every choice is answered in the person's voice.
   - Nothing a child taps or types reaches another child.

### Part C. Touching things on Tally Station (every room)

1. **A tap on a thing shows its words and at most two buttons, only these kinds:**
   - "Take ..." (as now, for things that can be carried);
   - the thing's own verb, where something is hidden in it or it does something. Examples: "Look under the mattress", "Open the drawer", "Pull the lever"; the `TSECRET` finds and the job things;
   - "Give her the ..." or "Use the ... on it?", when the child carries what fits.
2. **Remove the generic "Look under / behind / in ..." buttons** made by `tChoices`. Typed looks still answer, as now (`tLookAt`). Their "nothing there" lines are rewritten later by whoever writes the story, not in 125.
3. **Hints.** Every `TSECRET` find (about 14) must have a hint, in the words or the picture, that makes a child wonder before they see the button.
   - List each find with its thing's words now.
   - Where there is no hint, write one, marked as a draft. Example: "A corner of paper pokes out from under the mattress."
   - **The hint must be really there in the picture, or only in the words.** Never describe something the picture doesn't show (CLAUDE.md: everything the child reads about is really there). If the picture can't show it, the words carry the hint as a sound, a feeling or a thought ("The mattress sits a little high on one side.").
4. **Exits:** a tap goes through, or says why it won't (as now).

### Part D. The KIS station: "Use the ... on it?"

1. A tap looks at a thing (as now). Then add buttons:
   - **"Use the {item} on it?"** when the child carries an item that works on that thing;
   - **the thing's own verb**, where it does something itself: "Try the lock" on the locker, "Crawl in" on the gap.
   - At most two.
2. **Only offer an item that works there.** List every pair (thing and item) in your report. If choosing the item is itself the puzzle anywhere, say so and don't offer it there. Use a "Use something from your Bag..." picker instead.
3. **Rewrite the look lines that teach typing**, now that there are buttons (lines D1 to D3). List any others you find, with draft replacements.
4. **Typing works exactly as before.**

### Part E. Nok's first words match the power

Her first speech assumes the door is shut. If the power came back before the child found her, the door is open, and her words must say so (lines C1 and C2).
- If the game doesn't record that the child has met her, add a flag.
- **Old saves:** treat "met" as true if she is bandaged or free.

---

## 4. The lines (written by the main thread; use them word for word)

`{Month}` and the like are the game's own values. A new line means a new speech bubble (or one bubble with a paragraph break: your choice, but keep it the same everywhere).

### A. The warmth job

**A1** (after the month lines, at J2's win):
> Mission Control: "Cadet, one more thing, and it's a big one. The Stardust won't start. Something on this station is eating the power."

**A2:**
> "Can you get to the Power Room and tell me what you see? It's next to the Control Room. Call me when you're there."

**The Power Room, before the fix** (a tap; these are each thing's words):

| Thing | Words | Button |
|---|---|---|
| board, gauges (open the close-up) | "The power board, close up. Most of its little lights glow a sleepy green. One glows red, pulsing like a heartbeat. The names under the lights have gone dark. And the big gauge's needle is sinking, slowly, towards the red." Then, if the plan is still behind the board: "At the board's edge, a curl of paper sticks out from behind it." | "Look behind the board" (if the plan is there); "Step back" |
| lever | "A big lever at the end of the board. It's down." | "Pull the lever" |
| generator | "A round copper machine on a stand, with a crank on its side. It ticks quietly, like a kettle cooling down." | |
| crank | "A crank handle on the copper machine. You give it a turn. It moves once, stiffly, and stops." | |
| coils | "Two tall copper coils on a frame. They buzz, very faintly, like a bee in another room." | |
| spool | "A big drum wound with copper wire. Enough to reach the Moon. Nearly." | |
| cables | "Thick copper cables run along the floor and up the walls, like the roots of a tree." | |
| wallCoil | "A loop of spare cable hangs on the wall, coiled neatly. Somebody here likes things tidy." | |
| wallPanels | "Small screens on the side walls. Each shows one blinking dot, and nothing else. The sensors are dead." | |
| sign | "A small panel over the doorway. It flickers, too dim to read." (If the game writes on it, say what it shows instead, and tell me.) | |
| grates | "Two metal grates in the floor. A low hum comes up through them." | |
| beams | "Metal beams cross the ceiling, striped yellow and black where you might bump your head." | |
| pipes | "Copper pipes run along the tops of the walls. Now and then, they tick." | |
| lamps | "Three round lamps in cages. They glow a tired orange." After the power is back (if the lit picture shows it): "Three round lamps in cages, bright and steady now." | |

**Pull the lever, before the fix:**
> "You heave the lever up. The lights flare... then it clunks back down by itself."

**A5** (the report "One light on the board is glowing red"):
> Mission Control: "Red. That's it! One room's warmth unit is stuck on full. It's working so hard it's overheating, and it's dragging the power down with it."

**A6:**
> "The board can't tell us which room. The sensors are dead. But that room will be too hot, or too cold. Every room with a warmth unit has a thermometer on the wall, with a sign that says what's safe. Can you find the one that's wrong? Call me if you're not sure where to look."

(Only five rooms have a thermometer: the Control Room, Living Quarters, Greenhouse, Food Storage and Engine Room. That is why it says "every room with a warmth unit", not "every room". The heater dial beside each thermometer is the warmth unit's dial. The Docking Bay's small screen is not one of them.)

**A7** (once, when the first thermometer goes into the notes; on the radio):
> Mission Control: "That's one! When you have them all, put them on the chart on the Control Room wall. Our camera in there still works, so I'll see it too. And Cadet: don't touch any dials until I've seen it."

**A8** (a heater dial, before the chart is right):
> Mission Control, on the radio: "Not yet, Cadet! Let me see the chart first."

**A9** (the chart is wrong; in place of the current message):
> Mission Control: "I can see it. But {n} of the bars don't match your notes. Check them against what you wrote."
> (For 1: "But one of the bars doesn't match your notes.")

**A10** (the chart is right):
> Mission Control: "There it is. Now I can see the whole station at once. Which room is out of its safe range, and by how much? Go and turn its dial back by that much."

**The dial's own lines** (turned too little, too far): keep them as they are.

**A11** (the dial fixes it; after the dial's own line):
> Mission Control, on the radio: "I can see the power climbing back! Now the big lever, in the Power Room. It should hold this time."

**A12** (the lever, after the fix; in `tPowerBack(true)`):
> "You heave the big lever up. This time it holds. The lights come up, room after room, and the whole station starts to hum. Two doors slide open."
> Mission Control: "Tally Station is back on our screens. Every room of it! Cadet, that one's worth a card."

(Not "we can see you again": in A7 her camera in the Control Room still works.)

**A13** (added to A12, if the child has met Nok and she was behind her door):
> From the Observatory, a shout: "My door! Cadet, my door is open!"

**A14** (added to A12 instead, if the child has not met Nok yet):
> Far off, someone shouts: "Hello? The door! The door is open!"

(Not "above": the Observatory is on the same floor as the Power Room.)

### B. Call Mission Control: the choices

| When | The child says | Mission Control answers |
|---|---|---|
| any time before J4 is asked | "What happened here?" | "Six days ago the crew flew off in the shuttle, after a strange signal. Then the shuttle went quiet. Then the whole station went quiet too. You're our eyes now, Cadet." |
| J2 not done | "What should I do?" | "Start with the visitors' book, on its stand in the Docking Bay. When did the ships stop coming?" |
| J2 done, J3 not done (and J4 not asked) | "What should I do?" | "The shuttle's log is on the big screen in the Hangar. I need to know when something started pulling them." |
| J4 asked, the close-up not yet seen | "Where's the Power Room?" | "Find the Control Room. The Power Room is the next one along." |
| same | "Why won't the Stardust start?" | "Her engines need a big push of power to start, and the station hasn't got it. Something is eating it. Find out what, and she'll fly." |
| the close-up seen, no red-light report yet | "The big needle keeps sinking." | "Sinking. So something's draining the power faster than the station can make it. What else do you see?" |
| same | "One light on the board is glowing red." | A5, then A6 |
| same, and the child has pulled the lever | "The big lever won't stay up." | "No, it won't. Not while something is eating the power. What else do you see?" |
| same | "Everything looks fine." | "Then why won't the Stardust start? Have another look at the board for me." |
| after A6, the chart not right yet | "Where should I look?" | "Five rooms have a warmth unit, each with its thermometer: the Control Room, the Living Quarters, the Greenhouse, Food Storage and the Engine Room." |
| same | "What does the sign mean?" | "It says what's safe for that room. The first number is the coldest it should ever get. The second is the warmest." |
| same | "What do I do with the numbers?" | "Write each one down. When you have them all, put them on the chart on the Control Room wall. I'll see it on our camera." |
| the chart right, not fixed | "Which room is it?" | "You tell me, Cadet! Look at each room on your chart, and at its sign." |
| same | "Which way do I turn the dial?" | "Back towards safe. If the room's too hot, cooler. If it's too cold, warmer." (Check this matches what the dial does in both cases. If it doesn't, tell me.) |
| the fix done, the lever not pulled | "What now?" | "The big lever, in the Power Room. Give it a good pull." |
| after the power is back | "What should I do?" | the game's present hint text (`tOpenText`), for now. Mark it `/* to be rewritten by the story editor */`. |
| always, last | "Goodbye." | "Mission Control, out." |

### C. Chief Nok

**C1** (first meeting, the power still off; replaces the long speech):
> A woman sits on a nest of blankets by the telescope. "A cadet! Oh, thank goodness. I'm Nok, the Supply Chief. That door shut me in when the power failed, two days ago. And then I twisted my ankle on the ladder. Silly me."

**C2** (first meeting, the power already back):
> A woman sits on a nest of blankets by the telescope. "A cadet! Oh, thank goodness. I'm Nok, the Supply Chief. That door kept me shut in for two days, until the power came back. Then I hurried for the ladder and twisted my ankle. Silly me."

**Her choices, before she is free:**

| When | The child says | Nok answers |
|---|---|---|
| any time | "What happened to the crew?" | "Six days ago a strange signal came in. The others flew off in the shuttle to find it. Then the shuttle went quiet. And then the station did too." |
| not bandaged, no first-aid kit carried | "Can I help with your ankle?" | "There's a first-aid kit in the Sick Bay cupboard. Would you fetch it for me?" |
| bandaged, the power off | "How's your ankle?" | "Much better, thanks to you. But I don't fit through that vent like you do. We need the power back." |
| any time | "Tell me about the crew." | "Teo can't juggle, but he never stops trying. Ada can make anything grow, even out here. And Ravi? Ravi sits by the radio for hours. He says the stars talk to him." |
| last | "Goodbye." | "Off you go, Cadet. I'm not going anywhere." |

(These facts are the game's own: Teo's juggling film, Ada's seeds, Ravi's "The stars are talking!". Don't add new facts.)

**Once she is free:** her line asking for the two jobs stays as it is (it is already in her voice). After it, her choices are:
- "What should I do next?": the present hint text, marked to be rewritten.
- "Tell me about the crew.": as above.
- "Goodbye.": "Go on, Cadet. The Stardust won't pack itself."

### D. The KIS station

**D1, the locker.**
- Now: "A locker with a number lock. Type: open locker. The sign tells you the code."
- New: "A grey locker with a number lock."
- Button: "Try the lock".

**D2, the sign.**
- Now: "...An arrow points to a grey locker in the east corner. Go there and type: open locker."
- New: drop the last sentence ("Go there and type: open locker.").

**D3, the vent.** Its words stay. Add the button "Use the wrench on it?" when the child carries the wrench. The find's line stays ("You turn the screws. A lost star chip falls out!").

**The gap:** its words stay. Button: "Crawl in".

---

## 5. Don't change

- **The number rules** (`sNums`, `tNums`), the answers, and the cards' rules.
- **The examples done together** (still Marc's decision).
- **The other jobs** (J1 to J3, J5 onwards), except where table B answers for them.
- **The class link, the try link and the preview.** The main thread publishes.
- **The server.**
- **Battles, and anything off Tally Station and the KIS station.**

## 6. Saves (the class plays Tally Station now)

- **A save from 124.21 in the middle of J4 carries on where it was.**
  - If J4 was asked before 125 (no new flag), the diagnosis counts as given: go straight to the hunt.
  - Nothing is asked twice. Notes, the chart and the dials are kept.
- **Saves before J4, and after it, play as before.**
- **Test it:** make a save from 124.21 at each J4 stage, then open it in 125.

## 7. Before you say it is done

Everything in CLAUDE.md's list, and:

1. **Pictures at 1180×745, 820×1180 and a phone:**
   - the board close-up;
   - the Call menu in three states;
   - Nok's choices;
   - a Tally tap with a hint and its button;
   - a Tally tap with no button;
   - the KIS vent with "Use the wrench on it?".
   - Check every word against the picture.
2. **Play it as a child:**
   - call before going to the Power Room;
   - report "Everything looks fine";
   - pull the lever before the fix;
   - read three thermometers, close the game, open it again;
   - try a dial before the chart;
   - turn a dial too far;
   - find Nok with the power off, and again with it on (a fresh save).
3. **Check the new lines:**
   - no new line names the maths;
   - no new line says "Tap", "Your job" or "You earn a card";
   - no line, choice or picture gives away which room is stuck.
4. **Tests:**
   - Run every test in `checks/RUN_ALL.md` that touches Tally Station or the KIS station.
   - Update the ones that read the old lines, and say which.
   - Add tests for:
     - J4's states and the Call menu in each;
     - the old-save carry-on;
     - every Tally thing having at most two buttons, none of them a generic look;
     - the KIS pairs.
   - Say which tests ran, which did not, and any shortcut you took.

## 8. Send back

Commit on `claude/story-sample-2026-12-08`. Then message the main thread with:
- what you built;
- the tests run and not run;
- every DRAFT line;
- the hint list (Part C3);
- the KIS pair list;
- which light is red, and why that gives nothing away;
- any shortcut.

---

## 9. Version 125.1: Marc's correction to "Use the X on it?" (8 December, late)

**Marc's words** [Source: Marc, 8 December, late, on "The KIS station vent offers 'Use the wrench on it?'"]:
> "No. ... they see there's a glowing dot behind there. They know the vent is locked for some reason. So they try the wrench or they try the card or they try the magnet. And then they have that feeling of success when they actually figure out which thing they found works for this secret. That's how things should be where they know for sure there's something here. But if they know there's a secret there and you just tell them which one to use that's kind of stupid. I'm talking about where there is not clearly a secret. Like where I wanted them to look behind the picture or something like that. On the KIS station said that the picture is tilted or something you say look or something or maybe the commands are wrong you know maybe you should be like move the picture or take this because you are not enough take as a command either"

The main thread's pick A said "Use the wrench on it?" when the child carries what fits. That part was wrong. These three rules replace it.

### The rules

1. **A clear secret: the child chooses the item.** The child can see that something is there and that it is locked, stuck or broken: a vent with screws and something shining, a card under a grate, a broken robot arm, a locked drawer with a card slot, a burnt fuse, a thin slot. The puzzle is which thing to use. **Never name the item.**
   - Button: **"Try something from your Bag"**, shown only when the Bag holds something, whatever is in it.
   - Then one button for each carried thing, and "Never mind".
   - A wrong thing gets the thing's own answer ("That does not work on the vent."). The right one works as now. Which items work does not change.
2. **Not clearly a secret: the thing's own verb.** Nothing says for sure that something is there, but the words invite a touch: a corner sticks out, cold air comes from behind, a plate sits high. Then the button is what a child would naturally do to it: **"Move the poster"**. That is the help. The child no longer has to guess a command.
3. **Typed words: the natural verbs work.** "straighten", "tilt", "roll", "shift", "nudge" and "drag" mean push (move); "move" and "lift" already work. Today "straighten the poster" answers "Start with a doing word: look, take, open, push or use."

### The KIS station

| Thing | 125 | 125.1 |
|---|---|---|
| vent | "Use the wrench on it?" | "Try something from your Bag" |
| repair robot | "Use the wrench on it?" | "Try something from your Bag" |
| locked drawer (card slot) | "Use the key card on it?" | "Try something from your Bag" |
| fuse box | "Use the fuse on it?" | "Try something from your Bag" |
| launch console (thin slot) | "Use the star chart on it?" | "Try something from your Bag" |
| grate, old drone | "Use something from your Bag..." | "Try something from your Bag" |
| poster ("One corner sticks out") | no button | **"Move the poster"**, until it is moved |
| loose crate ("Cold air comes from behind it") | no button | **"Push the crate"**, until it is pushed |
| ship ("A small hatch sits under the wing") | no button | **"Open the hatch"**, until the wrench is found |
| floor plate ("sits a little high", once it can be seen) | no button | **"Lift the plate"**, until it is lifted |
| ammo box ("Counters rattle inside") | no button | **"Open the box"**, until it is opened |
| old chest | no button | **"Open the chest"**, until it is opened |
| chair on wheels | no button | **"Roll the chair"**, until it is rolled |
| bolt ("A shiny bolt on the floor") | no button | **"Take the bolt"** |
| locker, gap, the ten task things | as in 125 | no change |

- At most two buttons on a thing, as before. Each button goes once its find is made.
- The vent's line that names the answer goes: "The screws are tight. A wrench would turn them." becomes **"The screws are tight. Your fingers can't turn them."** Look for any other line that names the item a clear secret needs, and list it.
- The old drone's "Try oil" after the wrench fails stays: it is help after a miss, not before. List it.

### Tally Station and the mission ship (the same rule)

- Nok's locker (a thin slot "just the size of a card"): "Use the key card" becomes "Try something from your Bag", with Tally's carried things.
- The mission ship: the robot's "Give it the battery" and the console's "Use the key card" become "Try something from your Bag". A wrong thing gets a plain answer in the thing's voice; list each one you write as a draft.
- **Not changed:** Nok's "Give her the first-aid kit". She is hurt, and giving the kit is kindness, not a puzzle. [Proposal: the main thread asks Marc.]

### Before you say it is done

- Pictures at iPad sideways, upright and a phone: the poster with "Move the poster"; the vent's three steps (the button, the Bag's things, a wrong try, the right one).
- Play it as a child: wrong items first, leaving and coming back, a reload in the middle of a pick.
- No button anywhere names the item that opens a clear secret. Check every KIS, Tally and mission-ship thing in code, not only these.
- `story_sample_test.js` changed for the new buttons; also run `moved_box_test.js`, `station_playthrough_test.js`, `tally_test.js`, `tally_jobs_test.js`, `tally_guide_test.js` (give it 50 minutes), `station_online_test.js`, `parse_check.js`.
- The game says "Sketch version 125.1". Send back: the commit, the table as built, every new line marked DRAFT, the tests run and not run.
