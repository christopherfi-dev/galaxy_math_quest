# Every line a child reads: a review (11 December 2026)

**What this is.** It reviews every line a child sees in the game (`prototypes/kis_station_sketch.html`, version 142), in every place except Planet Chronosia. Nothing in the game was changed.

**How it was done.**
- A script pulled every string out of the game file, with its line number. It found about 10,000 strings outside Chronosia and the battle page. With repeats, code and ids removed, about 7,800 rows were left to read.
- The rows were read world by world, in six parts, by six reviewers working at once. Each one read every row in its part, and looked at the game code wherever it needed to know the place, the speaker, or whether a line comes before or after the child's first try.
- I then checked every quote in the CSV against the game file. All 293 quotes match (four of them join pieces of one screen). I checked the worst claims in the code myself: the heater (lines 11167 to 11201 and line 16513) and the lift crank (line 14829 against lines 15476 to 15479).
- Every rewrite is a **[Proposal]**. None of them gives an answer away.

**The kinds of fault**
1. Clipped or broken English (Marc, 11 December: "Broken English is not helpful").
2. A maths word, or the kind of maths, named before the child's first try (decision B, 10 December).
3. "You earn a card" (decided on 10 December: these lines go, as long as the card pop-up shows the card).
4. Help before the child's first try (Marc, 8 December: help comes after a miss).
5. A line that gives the answer away, or that can be read two ways.
6. A line that names a thing that is not on the screen, or a person the child has not met.
7. A word a Grade 3 child is unlikely to know, with no picture or story to explain it.

Severity: **1** confuses or misleads a child; **2** is clearly against one of Marc's rules; **3** is small.

## 1. Counts by world and kind

A row can have more than one kind, so the kind columns add up to more than the rows.

| World | Rows | 1 Clipped | 2 Maths word first | 3 Earn a card | 4 Help first | 5 Gives away / two ways | 6 Not there / not met | 7 Hard word | Severity 1 |
|---|---|---|---|---|---|---|---|---|---|
| KIS Station | 73 | 15 | 37 | 9 | 18 | 4 | 1 | 16 | 0 |
| Space and galaxy map | 7 | 4 | 1 | 1 | 1 | 0 | 1 | 1 | 0 |
| Planet Voltara | 16 | 6 | 3 | 0 | 2 | 7 | 2 | 1 | 0 |
| Galactic Trade | 6 | 5 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |
| Small worlds | 7 | 1 | 4 | 2 | 2 | 0 | 0 | 0 | 0 |
| Cards | 11 | 10 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| Practice battles | 3 | 2 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |
| Planet Xylophora | 20 | 2 | 7 | 11 | 2 | 0 | 0 | 2 | 0 |
| Planet Brindaro | 12 | 3 | 5 | 4 | 0 | 0 | 1 | 2 | 0 |
| Tally Station | 58 | 37 | 3 | 5 | 1 | 6 | 9 | 9 | 5 |
| Operation Stardust | 24 | 7 | 9 | 8 | 2 | 1 | 0 | 6 | 1 |
| Moon Tamber | 36 | 16 | 4 | 0 | 1 | 5 | 4 | 16 | 1 |
| Orrindell | 12 | 5 | 5 | 0 | 0 | 2 | 1 | 8 | 0 |
| Ossaline | 8 | 7 | 0 | 0 | 0 | 2 | 1 | 1 | 2 |
| **All** | **293** | **120** | **78** | **40** | **30** | **28** | **21** | **64** | **9** |

**What the counts say**
- **Maths words before the try (kind 2), 78 lines.** Decision B was carried out on Tally Station and on most of Voltara, but nowhere else. "Maths word:" boxes still open task screens on the KIS Station (10 tasks), Voltara (1: the glassmaker's scale, line 7763), the small worlds' locks, Xylophora, Brindaro and Operation Stardust. The station's first screen (line 7837) lists each broken part with the kind of maths it needs.
- **"You earn a card" (kind 3), 40 lines.** It is gone from Voltara only. It is still on the station, the asteroid belt, the small worlds, Xylophora, Brindaro, Tally Station and Operation Stardust. At line 11484 it sits inside Chief Nok's speech marks, so she seems to say it. That is the same fault Marc found at the Clock Tower.
- **Help before the try (kind 4), 30 lines.** Most of these are "See it first" examples and "A quick way" tips that show with the question. Tally Station (fixed in version 128) has only one left: Chief Nok's "Read the page before you touch a chart".
- **Clipped English (kind 1), 120 lines.** The worst places are Tally Station's notes and diary lines, Tamber's task lines, and the card rules (line 5848: "Your attack card? It misses it.").
- **Severity 1, 9 lines.** Four of them are one fault on Tally Station: when the stuck room is too cold, the heater's words still say "turn back" and "hums down" while the room warms up.

## 2. The 30 worst lines, with rewrites

Each entry gives the world, the place, the line in the game file, the kinds, the line as it is, and a [Proposal] rewrite.

1. **Tally Station, Control Room, the heater dial. Line 11167. Kinds 1, 5.**
   - Now: "The heater's dial. Each tap turns it back 1 degree. Turned back: 0 degrees."
   - Fault: in about half of all seeds the stuck room is too cold (`v.hot` is false; line 16513). The only button still says "Turn back 1 degree", and the room then gets warmer.
   - [Proposal] For a hot room: "The heater's dial. Each tap turns the heater down by 1 degree. Turned down: 0 degrees." For a cold room: "Each tap turns the heater up by 1 degree. Turned up: 0 degrees." The buttons should match: "Turn it down 1 degree" or "Turn it up 1 degree".
2. **Tally Station, Control Room, the heater fixed. Line 11186. Kinds 1, 5.**
   - Now: "You turn the dial back ${a} degrees. The heater hums down. The thermometer settles at ${t2}, inside the safe range."
   - Fault: for a cold room, the thermometer climbs while the words say "hums down".
   - [Proposal] Cold room: "You turn the heater up ${a} degrees. It hums louder. The thermometer climbs to ${t2}, inside the safe range." Hot room: "You turn the heater down ${a} degrees. It hums more quietly. The thermometer settles at ${t2}, inside the safe range."
3. **Tally Station, Control Room, the warmth chart. Line 11201. Kinds 5, 7.**
   - Now: "Which room is out of its safe range, and by how much? Go and turn its dial back by that much."
   - [Proposal] Mission Control: "There it is. Now I can see the whole station at once. One room is too hot or too cold for its sign. Which room is it, and by how many degrees? Go to that room and turn its heater until the thermometer is inside its sign's numbers."
4. **Tally Station, Power Room. Line 9961. Kinds 1, 5.**
   - Now: Mission Control: "Red. That's it! One room's warmth unit is stuck on full. It's working so hard it's overheating, and it's dragging the power down with it."
   - Fault: it sends the child to look for a hot room, but on some seeds the faulty room is too cold.
   - [Proposal] Mission Control: "Red. That's it! In one room, the unit that keeps the room warm or cool is stuck. It is working far too hard, and it is dragging the power down with it."
5. **Ossaline, the wait-wheel. Line 17083. Kinds 1, 5.**
   - Now: "From Grumble, count one," Corvel says. "Which spout fires on fire ${n}?"
   - Fault: "From Grumble, count one" can mean "Grumble is number 1" or "start counting after Grumble".
   - [Proposal] Corvel says: "Old Grumble fires first. Call that fire number 1. Which spout fires on fire number ${n}? Tap its carving on the wheel."
6. **Ossaline, the wait-wheel, the last part. Line 17373. Kinds 1, 5.**
   - Now: "From Grumble, count one," Corvel says. "The last fire was ${K}. When does Grumble fire next?"
   - [Proposal] Corvel says: "Old Grumble fired first, and that was fire number 1. The last fire was number ${K}. On which fire number will Grumble fire next?"
7. **Operation Stardust, Project Second Home. Line 16665. Kinds 1, 2, 5.**
   - Now: "Maths word: compare. ... What people need: a temperature from 0 to 30 °C. A day from 18 to 30 hours. Water on at least 3 of 10 parts."
   - Fault: a maths word before the try, notes instead of sentences, and "from 18 to 30" can be read two ways.
   - [Proposal] Take out the maths word. "People need a planet that is not too hot and not too cold: from 0 °C up to 30 °C, and 0 and 30 are both all right. A day must be 18 hours or more, and 30 hours or less. At least 3 of every 10 parts of the planet must be water."
8. **KIS Station, the probe card for Planet Dorr (help after a miss). Line 3646. Kind 5.**
   - Now: "A day on Dorr lasts ${d} hours. People need a day from 18 to 30 hours. Does it fit?"
   - [Proposal] "A day on Dorr lasts ${d} hours. People need a day of at least 18 hours and at most 30 hours. A day of 18 hours or 30 hours is all right too. Does Dorr's day fit?"
9. **Moon Tamber, the bridge landing. Line 15330. Kinds 1, 5, 7.**
   - Now: "...Each tunk turns both one notch. The gate opens only when both arms come home together. Put the peg in a minute, then pull the lever."
   - Fault: "Put the peg in a minute" reads as "in a moment". The line never says that one tunk is one minute. "Come home" and "collar" are not explained.
   - [Proposal] "The near arm turns on a stone ring with ${pr[0]} notches. The far arm turns on a ring with ${pr[1]} notches. Each tunk of the bowl is one minute, and it turns both arms on by one notch. The gate opens when both arms are back at their start marks at the same time. Choose a minute, put the peg in that minute's hole, and then pull the lever."
10. **Tally Station, the Listening Room, the map in the beeps. Line 11735. Kind 1.**
    - Now: "The new beeps aren't counting. Each dot comes in two bursts: steps across, then steps up."
    - [Proposal] "These new beeps are not a count, like the star signals were. They are a map, made the same way as Ravi's old printout. Each dot comes in two bursts. The first burst tells you how many steps across, and the second tells you how many steps up. Count the beeps in the next two bursts, and tap where the dot goes."
11. **KIS Station, the first ship report. Line 7837. Kind 2.**
    - Now: each missing part is listed with its maths: "MISSING · counting / adding and subtracting / multiplying and dividing / odd and even numbers / place value".
    - Fault: the first screen tells the child that the station is about maths.
    - [Proposal] Say what broke, from the story: "Engine Core: locked in its cage." "Navigation System: its key part is lost." "Shield Generator: no power." "Weapon System: the lock is scrambled." "Power Module: its wires burned out." (Check each against Marc's station story before use.)
12. **KIS Station, the Star Map easel. Line 2841. Kinds 1, 2, 4.**
    - Now: "A way to add many numbers. A trader counts gems: 25, 10, 25, 5, 25, 1, 25, 5. The 25s together make 100. The 5s make 10. 100 + 10 + 10 + 1 = 121 gems."
    - Fault: a finished worked example on the task screen, before the first try.
    - [Proposal] Take it off the task screen. After a second miss, or "Show me", do it together: "A trader counts gems. I put the 25s together first: 25, 25, 25 and 25 make 100. Now you put the 5s together. How many is that?" Then the child finishes the total.
13. **KIS Station, the Weapons Bay lock. Line 2553. Kinds 2, 4.**
    - Now: "Maths word: odd and even. Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9."
    - Fault: the word and the whole method come before the try. Nine other station tasks open with the same kind of box (lines 2472, 2526, 2579, 3051, 3102, 3128, 3139, 3181 and 3225).
    - [Proposal] Take out the box. Keep "Light every odd number on the lock." After a miss, the lock says what the child's numbers did, and then: "Look at the last digit of each number."
14. **Planet Voltara, the Sparkling River. Line 7425. Kinds 2, 4.**
    - Now: "See it first. The Gumblefish shows you ... The pearl sits at 230. 230 is close to 200. It is far from 300. So the nearest hundred is 200."
    - [Proposal] The Gumblefish blows a pearl onto a line. "This line goes from 200 to 300. When I call a number, hop to the stone it is closer to." Keep the solved example for after a second miss, done together, on different numbers.
15. **Planet Voltara, Nomad Hollow, the furnace. Line 7763. Kind 2.**
    - Now: "Maths word: gram. A gram is a very small weight. A paper clip weighs about 1 gram."
    - Fault: this is the last maths-word box on Voltara. It opens the task.
    - [Proposal] Take out the box. In the story: the glassmaker taps a weight. "This one says 10 g. That means 10 grams. A gram is tiny: a paper clip weighs about 1 gram." Add the word to the word book after the panes come out.
16. **Planet Voltara, the Council Hall plan table. Line 7481. Kind 5.**
    - Now: "750 is halfway. Halfway goes up. 880 is close to 900. 590 is close to 600."
    - Fault: the help after a second miss gives all three answers.
    - [Proposal] Lumi: "Let's look together, with a different number. 340 is between 300 and 400. It is 40 past 300, and 60 short of 400. Which hundred is it closer to? Now look at our three streets again."
17. **Planet Voltara, the tower log. Line 7519. Kinds 4, 5.**
    - Now: "240 shared over 8 hours. Think of 24 tens. 8 × 3 = 24."
    - Fault: it shows after the first miss and all but gives the answer.
    - [Proposal] First miss: say what the child's answer did ("If ${answer} went missing every hour for 8 hours, that would be ${8 × answer}. That is not 240."). Second miss: Lumi: "Let's look together, with smaller numbers. 60 went missing over 3 hours, the same each hour. 3 × 10 is 30. Is that enough? You try 3 × 20." Then back to the 240.
18. **Planet Voltara, Lumi sets the goals. Line 7309. Kind 5.**
    - Now: "We hope for 600 more happy people than unhappy people."
    - Fault: it can be read as "exactly 600 more", but the game counts 600 or more.
    - [Proposal] "We hope the happy people will be at least 600 more than the unhappy people. 600 more is enough, and more than 600 is even better."
19. **Tally Station, the Entry Hall. Line 9835. Kind 6.**
    - Now: "A photo in a frame: four people in blue suits, smiling. The station's crew."
    - Fault: the picture shows a plain cream board in that frame (the game's own list at line 10417). Lines 10027 and 10209 also talk about this photo.
    - [Proposal] Best: draw the crew photo, and keep the words. Otherwise: "A picture frame on the wall, with a plain cream board in it. Whatever was here has been taken down."
20. **Tally Station, Chief Nok gives the Handbook back. Line 10327. Kinds 1, 4.**
    - Now: Chief Nok: "The Handbook. Read the page before you touch a chart."
    - [Proposal] Chief Nok: "The Station Handbook! Keep it in your Bag, Cadet. If a chart ever puzzles you, it can help."
21. **Moon Tamber, the Lift Well. Line 15463. Kinds 1, 4.**
    - Now: "The lift, close up. ... The share balance in the Cold Store can tell you what you weigh. Tap a stone, then tap where it goes."
    - Fault: no goal is given, and a hint comes before the first try.
    - [Proposal] "The lift, close up. You want to ride the platform down to the Deep Store. The empty bin hangs beside you. The platform rests far below. The crank turns only when the two sides weigh the same. Tap a stone, then tap where it goes." Say where to find your weight only after the first miss.
22. **Moon Tamber, the Lift Well, the crank. Line 14829. Kind 5.**
    - Now: "A crank on the wheel. It turns only when the two sides are nearly even."
    - Fault: the game needs the two sides to be exactly equal (lines 15476 to 15479: "The needle stands straight up").
    - [Proposal] "A crank on the wheel. It turns only when the two sides weigh exactly the same."
23. **Moon Tamber, the Cold Store, the map frame. Line 15632. Kinds 1, 5.**
    - Now: "...Three thin panes of glowing glass lean beside it. Tap a pane, then the square where its top corner goes."
    - Fault: there is no reason to fill the frame, and a pane has two top corners.
    - [Proposal] "...The keeper's map will only show when the whole frame is filled with glass. Tap a pane, then tap the square where its top-left corner should go."
24. **Moon Tamber, the Humming Houses. Line 15577. Kinds 1, 6.**
    - Now: "Ssst. Take the few. Find the place. The rest follow the few."
    - Fault: the child is not told what place to find, or why. The grains never say their name, but later lines call them Fessk.
    - [Proposal] "Ssst. We are Fessk. Carry a few of us, and find us a new place to live. If the few like it, the rest of us will follow."
25. **Operation Stardust, Food Storage. Line 16584. Kinds 1, 2.**
    - Now: "Maths word: table. ... How many packs of each food? Energy: the points in 1 pack. Lasts: how many months."
    - [Proposal] Take out the maths word. "The crew of four needs ${v.p} energy points each, every month, for months ten, eleven and twelve. How many packs of each food will you put in the locker? The Energy column tells you the points in one pack. The Lasts column tells you how many months a pack stays good."
26. **Operation Stardust, the Control Room's old chart. Line 16568. Kinds 2, 4.**
    - Now: "Maths word: bar graph. ... Find the Greenhouse bar. It ends three lines above 20. Each line is a step of 2. So the Greenhouse has 26 lamps."
    - [Proposal] Show the old chart with no reading done: "An old chart is still pinned here. It shows how many lamps each room has." Read the Greenhouse bar only as help after a miss, done together: the game reads up to 20, and the child counts the steps of 2.
27. **Planet Xylophora, the building ground. Line 8984. Kinds 2, 4.**
    - Now: "Maths word: perimeter. The perimeter is the distance all the way around a shape. The cutters' tool box is 2 by 1. Its wall: 2 + 1 + 2 + 1 = 6 pieces."
    - Fault: this box sits beside every wall question.
    - [Proposal] Show nothing with the first try. After a miss, use the tool box together: the Site Chief counts the 2 and the 1, and the child adds the other two sides.
28. **Space, the asteroid belt. Line 4524. Kind 4.** (Its heading at line 4449, "Add 2-digit numbers, with regrouping", is kind 2.)
    - Now: "Ten right answers take your ship through. The rocks close in, so you have 2 minutes. A quick way: ${lv.tip[0]} ${lv.tip[1]}"
    - [Proposal] "Ten right answers take your ship through the rocks. They are closing in, so you have 2 minutes." Show the quick way only after a miss, or when the child taps "Show me". Head the screen "Asteroid belt · level N".
29. **Galactic Trade, Tavi's paper ("See it first"). Lines 5397 and 5386. Kinds 1, 4.**
    - Now: "Look at her paper. At the red stall she earns the most. But the blue and yellow stalls together leave her more." The paper says: "Red alone: rent 10. 10 − 10 = 0. 0 + 52 = 52".
    - Fault: a finished paper to look at, before the first trip, written in notes.
    - [Proposal] Let the child plan the first trip. After a miss, or "Show me": "Tavi has 10 coins for rent, and room for 2 baskets. Let's work out the red stall together. The rent is 10 coins, so she has 0 coins left. Then she sells her gems for 52 coins. Now you work out blue and yellow together."
30. **KIS Station, the station task bank. Line 1777. Kinds 2, 5.**
    - Now: "Write a times sum for the area."
    - Fault: it names "area", and "times sum" can be read two ways, because the word book says "the sum is the answer when you add". (These bank tasks are not reached on the station today; the trainer runs on Xylophora and in the Station Handbook.)
    - [Proposal] "Zip wants a quick way to count the crates. Write a times fact: the number of rows, times the number of crates in each row."

## 3. What I could not check, and calls I made

- **No pictures were looked at.** Every check of words against pictures came from the game's own lists of what each picture shows (for example line 10417 on Tally Station) and from the code. A line that passed here could still disagree with its picture. The next check should look at each screen at 1180×745, 820×1180 and phone size.
- **Out of scope:** Planet Chronosia (lines 7890 to 8478, 12242 to 12963, 13148 to 13289 and 14642 to 14829) and the battle page (line 6570, about 260,000 characters). The card-battle rule texts (lines 5848 and 5849) were read for their English only.
- **Orrindell starts earlier than its heading.** Its first part runs from about line 15680, inside what looked like Tamber's range. Those rows are marked "Orrindell".
- **Code a child cannot reach today,** so not flagged: the old trade season (lines 5122 to 5190, closed by the comment at line 5117). It still holds "Maths word: round" boxes, a "See it first", and "You earn a card" at line 5186. They will come back if it is switched on again.
- **The finds kit (lines 8478 to 8791)** is used only by Chronosia today. Only its shared "You earn a card" (line 8577) is flagged, because any planet that adds finds will get it. Lines 8612 and 8777 add the same sentence for Chronosia finds.
- **The station task bank (line 1777)** is not reached on the station today. It was flagged at low severity, because the trainer uses it on Xylophora and in the Handbook.
- **Teacher-only text** was not flagged: "For the teacher" (lines 570 to 605), "Teacher shortcut" lines, and the AI prompt text (lines 2366 to 2370). **[Conflict]** The curriculum codes such as "(AERO 3.MD.8)" do appear in the child's mission report table (Tamber's and Orrindell's TMLOG and ORLOG). They are flagged there.
- **Not sure a child can reach them:** the shared room engine's own words (lines 12967 to 13072 and 14276 to 14394), and the glow lines, which show only when option C is on. They were flagged at severity 3, marked "check".
- **Help shown only when the child asks** (hint lists on Xylophora and Operation Stardust) counts as help on request, so it was not flagged.
- **Marc's own task names** ("Fuel Calculation", "Coordinate Plotting" and the rest) are flagged in the CSV because they name the maths. Renaming them is his decision.
- **A music entry named "Lengthar"** (line 1017) was not checked. I do not know whether music names are ever shown to a child.
- **Line 6494,** "Finish a task to earn your first card", is in the empty card book and explains how cards come. It was not counted as a "You earn a card" line.
- **The extraction may have missed text.** Text built from many small pieces, or put together in code, may not be in the 7,800 rows. Three reviewers found and added such lines by reading the code (for example 3128, 3181, 7550 and 7837). A search for the most common fault words ("earn a card", "Maths word") was also run on the game file itself, and the counts agree.

## 4. Files

- `proposals/GMQ_Review_Every_Line_2026-12-11.csv` lists every flagged line, 293 rows. Its columns are world, place, line, quote, kind, why, rewrite and severity. The rows are sorted by world and then by line.
