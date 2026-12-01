# Operation Stardust: version 118, the guidance pass (build note)

The Stardust builder, 1 December 2026. Branch `claude/stardust-build-2026-11-30`. For the main thread's review. The main thread puts it on the class link after review [Source: Marc, through the main thread: "Push it. I'll play live with kids"].

Why: in class on 114, a child said "I literally don't know where to go right now." Marc's brief: "I don't want children relying on hints... It must be more clear about where to go. Or several things to do." So in 118 **the world shows where to go**, and Hint only reminds.

Version 118 sits on top of 117. The Greenhouse work (Handbook chapter 5, J10, J11) is kept in history (6cd6c85, c9ccc78) and comes back as 119.

## 1. The world shows where to go

1. **Whoever gives a job says where, once, in the story.**
   - Mission Control's first words now end: "And when you can: the shuttle sent its log home. It's on the big screen in the Hangar, through the big doors to the east of this bay."
   - The thermometers: Mission Control already names the five rooms (114).
   - Every other job is given in the room where it is done, or names its room.
2. **Things with an open job draw the eye.** Calm blinking, slow (1.8 seconds). Under Reduce Motion it is a steady glow instead.
   - The Hangar's big screen reads **LOG WAITING** in yellow until the log is done. Then it reads SHUTTLE LOG again.
   - Each thermometer still to read has a small red light above it. It goes out once that thermometer is read.
   - When all five are read, the Control Room's wall chart has a green ring. It stays until the heater is fixed.
   - The Chief has a speech bubble with "!" over her head while she has something for you.
   - Every other open job's thing has a dashed yellow ring (the book, the lever, the power board, the dish, the first-aid cupboard, the stores, the charts, the crates, the glass tank, the gauges, the pump, the watering can).
3. **Several jobs can be open at once.** `tOpenJobs()` lists every open job with its room. The Mission list shows them all, at the top: "Open jobs: the shuttle's log, on the big screen, in the Hangar; the warmth chart: thermometers to read in the Control Room, the Living Quarters, the Greenhouse, Food Storage and the Engine Room."
4. **The doorways draw the eye.** In a room with no open job, the one doorway that leads toward the nearest open job has a soft yellow pool of light on the floor and a big arrow pointing out through it. In a room with an open job, the job's thing blinks instead. [The main thread chose one lit doorway, 1 December.]

## 2. Hint, look and the rest: no route

- **Hint** (and help, stuck, lost, clue) gives the same words as the top of the Mission list: what is open and which room. It never gives a direction or a route.
- **look** names the things here, the ways out, and the open jobs.
- **Done!** A finished job's thing says "Done!", what was done, and what is open now.
- **A thing still to come** (the launch console, the space doors, and so on) has its own story line, then what is open. Never "comes soon".
- **One check-in from Mission Control.** After about 5 minutes with nothing new (no new line, find, job, reading or bag change), the radio says once: "Cadet, how are you getting on? Still open: …". It never comes again for those jobs, and never while a job is open on screen. (114 to 117 had none; the work in progress had one every 3 minutes. That is gone.)
- **The Mission list** (from the WIP, kept): each job's line says where it is; the thermometers say "Thermometers read: 2 of 5. Still to read: Greenhouse, Food Storage, Engine Room." (no values); the fuel gauges say how many are noted.

## 3. The end of the built road

When every built job is done, nothing is left open. The Chief, the Hint and the Mission list all say, in the story: Chief Nok: "That's all I need for today, Cadet. Come back tomorrow: the Greenhouse will need you." Then: "Until then, the station still hides its secrets."

## 4. Words a child reads

- **HERE words.** Every thing in every room has a child's name in one table (`TSNAME`): "light switch", "visitors' book", "first-aid cupboard", "fuel gauges". No digits, no joined-up words like "spareBox". The test checks every room.
- **Typing a name.** "look visitors' book", "take Chief Nok": the game matches the child's words, capitals and apostrophes ignored.
- **"take" never meets silence.** A thing that cannot be taken answers in the story, with the reason (`TTAKE`):
  - "take cup": "It's Nok's cup, still half full of cold cocoa. Somebody left in a hurry. Leave it for her."
  - "take book": "The visitors' book belongs to the station. Every visitor signs it. It stays on its stand."
  - anything else fixed: "The [name] belongs to Tally Station. It stays here, for the crew."
  - a thing that is not here: "You don't see a spaceship here to take. Tap a thing in the picture to look at it closely."
  - Things that can give something (the spare box, the cupboard, the suit, the tin shelf, the wall panel, under the bed, the Chief's locker, the drain, the floor hatch, the welcome crate) work as a tap does.

## 5. Kept from the work in progress (all in the brief)

- **E.** One secret count on Tally Station: "Tally Station secrets N of 25". The KIS count "of 24" shows only on KIS.
- **I.** The visitors' book opens as a book: two pages, the title on the left page. Its faded back pages say "Too dim to read here. Maybe when the lights come back on."
- **1.** Graph questions read as sentences in every theme (no "How many more the red box").
- **2A.** The question sits in a bright yellow box at the top, the answer box under it, the Maths word below.
- **3.** A colour's bar is that colour (grey is grey); bars for names share one colour.

## 6. Also in 118

- **The Chief without her stick until it is given** [Marc's class, the photo at the end of 114]. The painted rooms thread cut C4 (44df650). While she is shut in the Observatory she sits on her blankets (c4_sit), as the story says ("A woman sits on a nest of blankets"). Once free, she stands without the stick (c4_front). Only after the child gives the stick does she have it (c4b_front).
  - The rooms piece makes each cut-out once. The game swaps the Chief's picture in her sprite itself (`tChiefPic`), without changing the piece. [Proposal to the painted rooms thread: a `setThingImg` call in the piece would be cleaner.]
  - C4 has no ankle bandage. Her words still say her ankle hurts.
- **The secret vent is never lit** as a way out of the Observatory once the power is back, unless the child has found it. In the dark it is the only way out, so it is lit then. It is never given as a way in.
- **No walking on furniture** (Marc's class, 117): the painted rooms thread's 2ec2a93, 44df650 and 5a5e9b0 synced whole: every piece blocked to its feet, fronts for the Galley table, the card table and the ship, stand points moved off furniture.
- **The food packing (117.1)**: the main thread's J9 block (bac407e) taken in as it stands: every short group named in its month, repack keeps the tally, the Chief's words from the second trip.

## 6b. A wrong-answer child is told something new each time

[The new main thread, before the class push: "a wrong-answer child repeating each job's failure three times and being told something new each time."] Before 118, most jobs gave the same words when the same mistake was made again.

Now every failure point has three levels, counted for that step only (`tjHelp`):
1. what is wrong (as before);
2. the same, plus a way to work it out (for example: "Try this: one month at a time, make a mark for each line on its page. Count the marks in fives.");
3. the same, plus one thing to check (for example: "Start with January: your tally for it does not match its page.").

The help never gives the answer. It names where to look, or the numbers already in the picture.

Two faults in 114's dial words, found while reading them, are fixed: "1 degrees"; and a cold room turned too little said "Now too cold" (it was still too cold).

Not covered by the new test: J9 (the main thread's 117.1 block: its trip names what went wrong, and the Chief's words change from the second trip; the same packing three times gives the same trip); J6's live count (each replay changes what the child counted, so the test cannot repeat the same wrong count; its second and third messages are written to differ, but no test checks them).

## 7. What could prove this wrong (check these)

- A child who never looks at the floor may miss the doorway light. The arrow is large and yellow, but the test can only check that it is drawn, not that a child sees it. Watch one child in class.
- Two open jobs in opposite directions: the light shows only the nearest. The Mission list names both.
- The Chief's "!" bubble sits over her head. On a phone it is small.
- The check-in waits 5 minutes. In a class lesson that may be too long or too short. [Proposal: Marc decides the minutes.]

## 8. Tests

See `checks/RUN_ALL.md`, version 118.

## 9. Pictures

`proposals/pictures_stardust_118_2026-12-01/` (28 .webp):
- `guide_*`: from the lost-child test at iPad sideways, iPad upright and phone (the Entry Hall's glowing doorway, the Hangar's LOG WAITING screen, the open visitors' book, the question box; the wall chart and the thermometer lights on the iPad).
- `c_*`: the cues at iPad sideways, stage by stage (Entry Hall, Docking Bay, Hangar, Control Room, Living Quarters, Sick Bay, Observatory, Food Storage).
- `ch_*`: the Chief: sitting while shut in, free without the stick, with the stick once given.
