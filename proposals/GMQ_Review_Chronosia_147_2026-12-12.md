# Review: Chronosia's main road, version 147, played as a child

**Date:** 12 December 2026. **Reviewer:** a fresh read-only thread, sent by the main thread. **Branch:** `claude/review-chronosia-147-2026-12-12`.
**What I changed in the game:** nothing.

**How I played.**
- The real game, `prototypes/kis_station_sketch.html`, in Playwright, at 1180×745 (iPad sideways), deviceScaleFactor 1.
- Cadet **Nova** walked the whole main road on foot, from the landing to the Council's reward. Every step was a new run of the browser on the same saved profile, so each step was also a close and reopen.
- Cadet **Orbit** started a new game to see a second clock board. It also used up the Stabilizer's three charges.
- Cadet **Lyra** was used only for the pictures at 820×1180 and 390×844.
- I entered Chronosia as the test does: `skipIntro(); goChronosia();`. For Orbit and Lyra I also jumped between rooms with the test's `place` lines, to save time.

**One thing to know first.** I meant to read only the set-up lines of `checks/chronosia_main_road_test.js`. Its first screen also shows the comment block and the first checks of part A. So before playing I had seen a few of the expected lines (the landing line, the Keeper's wheel line, and that "spare" should say the Keeper keeps them). I did not open the design files or the 147 report until after my retell.

---

## 1. The retell

**As a child would tell it afterwards (written before I read the design):**
> I landed on a planet where the sky had a crack and the sun did not move. I fixed eight broken clocks for the big lizard in the Clock Tower, and then I worked out when the seventh quake would start so a machine could hold it, and then it got to evening. Then I worked out which missions the Council people could not go on, and they gave me a sight for my ship's weapons.

**The design's three sentences:** "The day got stuck when quakes stopped the clocks. I set the clocks right, held back the last big quake, and evening came. [The portal case comes later.] I got a new part for my ship's weapons."

**Where they differ:**
- **The cause.** The design says the quakes stopped the clocks and so the day got stuck. My child knew the sky was cracked and the sun was still, but did not link quakes to clocks until the Keeper spoke. The runner's line that says it plainly ("The quakes stopped every clock, and now the day can't move on") was never heard in my play. It is only reached by tapping a thin strip at the peach runner's feet (see section 3 and fix 1).
- **"Set the clocks right"** matches.
- **"Held back the last big quake"** matches, but my child said "worked out when it would start". The child remembers the sum more than the story moment.
- **"Evening came"** matches, but it felt small. The Watcher falls asleep, and nothing sends the child on. The Hint then pointed at the Cougar Rock.
- **The Council's week** is a whole quest in the game. The design's sentence leaves it out. A child will remember it, because it is the longest part.
- **The reward** matches.

---

## 2. Did I know why before each task started?

| Task | Did I know why? | Where I learned it |
|---|---|---|
| Go to the Clock Tower | **No.** | The landing says only "Chronosia needs your help." Then Hint said "The Clock Tower needs you." No one said why. The runner's reason exists in the code but I did not reach it by typing or by the natural tap. |
| The clock board | **Yes.** | The Keeper, first talk: "The whole day waits for the great clock, and it will not run until all eight tell a true time. I will hold the great clock still on its rope, if you will set the small ones." |
| The Quake Station | **Partly.** | The Keeper, after the board: "Start the day, and the seventh quake comes with it. Go to the Watcher first." The child does not yet know what "the seventh quake" is, or who the Watcher is, or where. Hint then said "All is done here. Step back out to the map." |
| The Stabilizer | **Yes.** | The Watcher: "The Stabilizer can hold it, but only if it switches on at the very minute it starts, and off at the very minute it ends." |
| Go to the Council | **No.** | After the quake, the Watcher falls asleep. Hint said "The Cougar Rock needs you." I found the Council Hall only by walking east twice from the square. The landing line ("The Council has a new part for your ship's weapons") is the only clue, and it was many screens ago. |
| "Who goes where?" (matching) | **No.** | Hint: "Use the round table." Every member said only "Help us plan our week. The list is on the round table." There was no story reason. |
| The Council's week | **Yes, after the matching.** | Zara: "If one of us starts a mission and cannot finish it, it must be flown again, and that is a ninth trip." Sara, after the matching: "Ask each of us why. Then use the round table again." |

---

## 3. Lines an 8-year-old would not follow

**The landing and the walk**
- Outdoors, "look" always says "Planet Chronosia, seen from above… A river cuts the land in two. You have found no places yet. Mist hides the rest." The picture shows a meadow with a burrow and a rock, not a map. This happens on the landing, at the pool, the square, Quake Hill and the Hollow Tree. Inside rooms, "look" works.
- "go out" from a room says "You step back out. The map of Chronosia is around you." The picture shows the square.
- "talk" alone: "Talk what? Tap a place on the map." There is no map on screen.
- On Quake Hill, "look hut" says "The Quake Station: a round stone hut". Then "enter hut" took me to the **climbers' hut on the mountain**, with its log book about a mountain growing younger.
- "Teacher shortcut." starts the landing line when the game is entered by the teacher jump. A child will not see it, but Marc's testers will.

**The Clock Tower**
- "a brass valley plate under each one": what is a valley plate? The plates are blank in the picture.
- "On some, the wheels slipped but kept on turning, until the last shake stopped them." Too abstract. It is the key to the whole task, and it comes before the child has seen a wheel.
- "Its gear has counted to a morning time, so it stays still." A child does not know a gear can count.
- "Start the day, and the seventh quake comes with it." No one has said there were six.
- The Keeper's third talk joins all three boxes of the first talk into one long box.

**The Quake Station**
- "You set the Stabilizer for the morning, and the morning is long past." The child has not been told what time it is now. 5:04 first appears after a miss that spends a charge.
- "The Stabilizer is drained. It needs a minute to charge." The dots stay empty after a minute. They fill only when the child closes the Stabilizer and opens it again.

**The Council Hall**
- Every member's first talk is a character sheet, not speech:
  - Sara: "I am the Senior Historian." Loves learning about ancient civilizations. Loves to open time capsules…
  - Tim: "I am the Head of Astro-Tech Development." Has been studying the sun and wants to stop it from spinning away! Needs the help of aliens to stop the sun.
  - Alex: "I am the Chief of Prehistoric and Robotic Studies." Wants to have a pet stegosaurus.
  - Zara (second talk): "I am the Quantum Physics Director." … "One of the holes is a huge black hole that is forming next to **their** planet!" (She is speaking about her own planet.)
- Zara's first talk says the portal tears the sky. Her second talk says time travel is making a black hole. These are two different stories.
- "Ask each of us what we cannot do." But until the matching is done, none of them says what they cannot do.
- The book (Marc's own text) is hard for Grade 3: "Embark on a journey to the distant planet of Solarius-IV, a world where the sun's rays are critical to the survival of its unique flora and fauna." Also "different dimension", "Intergalactic", "Uprising", "chaperone".
- "The Council reads your list. 2 of the four nod. 2 shake their heads." It does not say which two.
- "look book": "It has ten pages. Each mission has a page." "look timetable": "Eight missions". Both are true, but a child will wonder why ten and eight.

**Things the words name that are not there (CLAUDE.md, "is everything really there?")**
- Landing: "look crack", "look shadow", "look river", "look mist", "take flowers" all say "You do not see that here." The landing line names the crack and the shadow.
- "take rock" says "You have not found that place yet. Walk into the mist." This is the same fault as "take clock" in `INFO_FROM_MARC.md` line 2561. It is still there.
- "take stool", "take lamp", "take keys", "take dog", "take papers", "open cupboard": all "You do not see that here." The child can see them. A "too heavy" or "the Keeper's" line would be honest.
- "look gears" in the tower gives the board's line, not the gears' line.
- Tower top: "look" describes the room below. "look view" says "You do not see that here", though the line just named the valleys, the lamps and the crack.
- "go stairs", "climb stairs" and "up" do not reach the tower top. Only a tap on the big right-hand door does, and that door is called "tower door", the same as the way out.

**Stale lines after the day turns**
- Tower Square, evening: "look clock" still says "Its hands stand still." "look people" still gives the peach runner saying "We all start together when the great clock strikes. Not before!" The runners have gone.
- Quake Hill, evening: the sundial still says "It has no shadow, though the sun is out."
- Tick Lane, evening: the clock over the door "Its hands stand still."

---

## 4. Names the maths, gives an answer away, or can be read two ways

**Read two ways (the most serious)**
- **A plain clock's mark.** A slipped clock with no mark, such as 9:83 or 4:78, must be set to the **morning** (10:23 AM, 5:18 AM). 10:23 PM and 5:18 PM are refused. The reason is the plate of hours: plain hours under 12 are morning. But the plate shows only after "look under board". Orbit never looked there, so the plate never appeared, and the Keeper still said: "You set clock 4 to 5:18 in the afternoon, cadet. Its gear has counted to a morning time." On a 12-hour face, "4:78" carries no morning or afternoon at all. A child cannot know the rule without finding the plate.
- **"Neither"** is chosen already on every clock and on both Stabilizer dials. A child who leaves it is told "You set the Stabilizer for the morning". They chose nothing. "Neither" is also not a word a child will link to "a plain 24-hour time".
- **Alex and page 8.** "Risky means something big is about to hit the place." Page 8 says "Robots are thinking of taking over people… You have to be quick." A child may call that risky. The game wants 7 only. This is a small risk.

**Gives the answer away**
- On the board, the true clocks are the only ones with AM or PM. A child learns "the clocks with letters are fine" without reading them. The design may want this, but it is a tell.
- After any pull, each true clock's gear turns green. That is fair feedback, but the child can then find which clocks are right by trying, one change at a time, with no limit.
- The robot dog's number line draws "it must rest after 25 minutes" with a mark short of the end of the run. The yes-or-no answer can be seen. It is an example, so this is minor.
- In the dog example, the right choice ("Yes, it was too long.") is always first.

**Names the maths:** I found no "Maths word" box, no "now you are measuring", and no "Hint" before a try on the main road.

---

## 5. The help

**The board**
- First miss (nothing set): "The gears behind clocks 1, 2, 6, 7 and 8 stay still." Then the Keeper's wheel line about 60 minutes. Good. "Show me" appeared only after this first pull, not before. Good.
- The wheel line is given even when the child's mistake was a mark, not minutes (Orbit: the minutes were right, the mark was wrong). It does not fit the mistake.
- Only the first wrong clock is spoken about. Clocks 6 and 7 were also wrong, and nothing was said about them. On the third pull, the Keeper said the same line about clock 2 again. Fine, but a child may think only clock 2 matters.
- Second miss: "Stuck? We can do a smaller one together first." The spare for Nova was **1:62**, about minutes. But the miss that was just spoken about was a **mark** (clock 2, AM or PM). The help did not match the mistake the child had just heard about. (The test says the spare is chosen by "the first slipped clock wrong in its numbers". That rule ignores what the Keeper just said.) For Orbit it chose **7:50**, the mark spare, which did fit.
- The spare was done together: the Keeper did step 1, we did step 2 together, I finished step 3. A miss inside the spare gave a good line: "Not 62. Start at 60, and count on to 62." The numbers were smaller.
- But the spare is the same kind of thing (a clock). CLAUDE.md asks for "a different quantity". The spare's picture also does not change as the steps are done: it stays 1:62 to the end.
- After the spare, "Back to the board" went back to the board with my clocks kept. Good.

**The Stabilizer**
- AM miss: "the morning is long past". No charge spent. Then a nudge, "Look at one quake. How long did it last?", which is about lengths, not about AM. Mixed.
- The nudges come in a fixed order after each miss. They do not follow what the child did. A child who was 5 minutes late got "Write down how long each quake lasted."
- The slate: done together, smaller, a different story (a skipping game). It led straight back to the quake log. This was the best help on the road.
- A miss inside the slate: "Not 5. Count on from 2:46 to 2:48." Clear.

**The week**
- Sara's first miss: "Remember: I must stay on Chronosia all week." Second: adds "Look where each of my missions is." Clear and in story.
- Zara's misses, then the robot dog after the second. Done together, smaller numbers, a different thing. Good, and it fits Zara's limit (crossing the hour).
- "Show me" on the week came only after the second Zara miss. On the board it came after the first miss. A child will not know when to expect it.
- "Who goes where?" had no help at all after a miss.

**Wrong or confusing help:** the 1:62 spare after a mark mistake; the wheel line after a mark mistake; "Its gear has counted to a morning time" when the child never saw the plate of hours.

---

## 6. Fit (pictures in `proposals/pictures_review_147/`)

Files are named by step. Those starting `L_` are taken at all three sizes. The rest are at 1180×745.

- **1180×745:**
  - the clock buttons 1 to 8 are 36 to 38 px wide, under 44.
  - **The Council's week does not fill the picture.** The picture stays the hall. The mission list, the book and the timetable all open in the side panel. The child must close the table, open the book, close it, talk to members, and open the table again. This breaks Marc's rule "the picture shows the task".
  - The book and the wall timetable open in the side panel, not the picture.
- **820×1180:**
  - the week's first line of instructions is scrolled off the top of the panel.
  - The keypad's "iPad keys" button is 82×29 px.
  - Otherwise good.
- **390×844 (phone):**
  - the clock board and the Watcher's log are drawn so small that the times cannot be read (about 6 px text).
  - The floating keypad covers the command box and the Actions row.
  - The Stabilizer's "ON at" row scrolls off the top.
  - The clock buttons are 34 to 36 px.
  - Time inputs are 43 px tall.
- At 820 and 390, the Stabilizer and week pictures marked `07` and `08` were taken after the board was solved by code. At 1180, the `L_1180x745_07` and `08` pictures show the game before the board is done ("The Stabilizer waits…"). That itself is good: the order is held.

---

## 7. Close and reopen at each stage

Every step was a fresh browser on the same profile.

| Stage | Kept after reopen? |
|---|---|
| The landing, mid-card | Yes, the card came back. |
| The board, with my settings and the gears | Yes: the clocks I set, the green gears, and "Do one together" were all kept. |
| Inside a spare | I did not close mid-spare. |
| The Stabilizer charges | Yes (●●○ kept). After the charges ran out, reopening after a minute showed ●●● again. |
| The day turned | Yes. |
| The matching and the limits | Yes. |
| The week's entries | Yes, the last plan typed (3, 0, 7, 0). |
| The reward | Yes. I got it once, and it showed once in My cards (U-WS). I did not replay the week to try for a second one. |

Nothing was lost.

---

## 8. The ten things I would fix first

1. **Make the runner's reason reachable.** Add "talk runner" and "talk peach runner" as typed words, and a runner button on arrival in the square. Make the tap target bigger than the feet strip. *A child feels: "Why am I going to the tower? Nobody asked me."*
2. **Make the plate of hours appear on the first miss with a mark** (or on the board from the start, as a thing the Keeper points to). Never say "counted to a morning time" before the child has seen the plate. *A child feels: "That is not fair. How was I meant to know 4:78 is morning?"*
3. **Put the Council's week in the picture.** Draw the eight missions (page, where, date, start and end time) and the four limits as the picture while the table is open. *A child feels lost, flipping between the book, the wall and four people, and forgets what each one said.*
4. **Send the child on after each step.** After the board: the Keeper names where the Watcher is ("the round hut on the hill behind the tower"). After the quake: someone says "The Council is waiting for you in the hall, east of the square." Hint should point to the main road, not the Cougar Rock. *A child feels: "I did it… now what?" and walks away.*
5. **Fix outdoor "look"** so it describes the place in the picture, not the planet map. *A child feels the game is not looking at the same thing they are.*
6. **Rewrite the members' first talk as speech,** in whole sentences, and drop Zara's black-hole line (it fights the sky-tear story). Have each member say their limit when asked, or say "Plan the missions first, then ask me". *A child feels: "Zara told me to ask them, and they won't tell me."*
7. **Match the help to the mistake just spoken about.** If the Keeper speaks of a mark, the spare should be a mark spare, and the wheel line should not follow. If the Watcher's miss was AM, nudge about the time of day, not lengths. *A child feels: "I got help about something I did right."*
8. **"Neither" should not be chosen at the start,** and it needs a child's word ("no letters"). *A child feels told off for a choice they never made.*
9. **Fix the stale evening lines** (the great clock, the runner, the sundial, the lane clock). Make "enter hut" on Quake Hill go to the Quake Station. Make "take rock" and "take flowers" answer honestly. *A child feels the evening did not really happen, or that the game is broken.*
10. **Phone fit.** Draw the board and the log large enough to read at 390 px, and keep the keypad off the command box. (Marc's class uses iPads, so this is last.) *A child on a small screen cannot read the clocks at all.*

Smaller ones:
- Make the clock buttons 44 px wide.
- Refresh the charge dots when the minute passes.
- Give "Who goes where?" a miss line that says who shook their head.
- Let "go stairs" reach the tower top.
- Make "look view" work at the top.

---

## 9. What could prove me wrong, and what I could not check

**What could prove me wrong**
- A real child may tap the peach runner first, just because it is the first person they see. Then finding 1 matters less. To check: watch two children in the square, and count how many tap the right runner.
- Marc may want the plate of hours to be a find that stays hidden until looked for (CLAUDE.md: "their own find"). Then finding 2 becomes: make the Keeper point to it after a mark miss.
- The design may mean "Who goes where?" to stay as a step before the week. If so, it needs its own story reason. If not, it should go.
- I played as an adult pretending. I may have guessed the 24-hour rule faster or slower than a child would.
- My Alex and page 8 worry may be wrong. Children may read "something big is about to hit" very literally, and pick the asteroid at once.

**What I could not check**
- Sound, and "Read to me".
- Real touch on an iPad: I used mouse clicks, and some typed commands.
- The case-solved paths (the Council's note after a miss), and the portal case.
- Sara's line before the day turns: Nova went to the Council only after the evening.
- The Tick Lane baker, the children's "Shadow tag!", and the Hollow Tree family's talk.
- Old saves from 146.
- A reopen in the middle of a spare or the slate.
- Replaying the week to look for a second reward.
- Card pop-ups: I turned them off (`GMQ_NO_CARDPOP`), as the test does.
- I ran no number rule on thousands of seeds. I saw two boards (seed 4 is the test's; Nova's was 5 slipped and 3 true; Orbit's, seed 25288, was the same split).

---

## 10. The game against the design (pass 4 and the 147 report)

| Place | Design (pass 4) | Game (147) |
|---|---|---|
| Landing | "a new Engine Core" | "a new part for your ship's weapons" (Marc's 12 December decision; the design file was not updated) |
| Peach runner | First meeting sends the cadet to the Clock Tower | The line exists, but only behind a "Talk to the runner" button after a tap on a small strip. Typed "talk runner" and "look people" do not reach it. "look people" gives a different line: "We all start together when the great clock strikes. Not before!" |
| Board, looked at | "like 3:67" (example) | The cadet's own number, "like 18:82". As planned. |
| The gears, looked at | "Big brass gears behind the board. None of them turns." | "look gears" gives the board's line. "look behind board" gives "Behind the board, big brass gears." |
| The plate of hours | Under the board, found by looking | The same. But the design has no line for a mark miss before the plate is found. |
| Keeper's wrong-mark line | "counted to an afternoon time" (example) | "counted to a morning time" for plain times under 12. It follows the plate's rule, but the child may never have seen the plate. |
| Spares | Chosen after the second miss or "Show me" | The game chooses by "the first slipped clock wrong in its numbers", not by the mistake just named (147 report, from addendum 1). |
| Stabilizer marks | AM miss line | The same. The game also has a "Neither" choice, already chosen, not in pass 4. |
| Charges | Not in pass 4 | Three charges; drained needs "a minute". The dots don't refresh. |
| Evening, square | Bell line, then "The square is empty…" | The same. But "look clock" and "look people" are stale. |
| Evening, sundial and lane clock | "My shadow moved!" (children) | The sundial still has no shadow. The lane clock still stands still. |
| Tower top | Lamps, and the crack over the portal | The same line. But "look" there describes the room below. |
| Council, before the week | Zara's first meeting, then each member's limit | A "Who goes where?" matching step comes first. The limits come only after it. The members' first talk is the old character-sheet text (147 report §4 notes Tim's). |
| Robot dog | After a second miss on Zara's line | The same. |
| Reward | "a heavy brass core… Engine Core" | "a small brass sight… for your ship's weapons", card U-WS. This follows Marc's newer decision. |
| Look lines §6 | Wheels, spare wheels, slate, valley plates | I checked "plate", "look under board", "look behind board" and the slate in play. I did not test every typed word in §6. |

---

*Pictures: `proposals/pictures_review_147/` (compressed to 256 colours to keep the public repository small).*
