# Gemini H · Survey, Launch and Trophy · 23 December 2026

Marc’s original return is [KIS-H.zip](originals/KIS-H.zip), saved before anything was opened. It holds H1 to H5. SHA-256 `e2b02bbd71c81efd0e3688ac8e06aaa563c0234bd43ed62309a1d5aa4ba95376`.

**Survey is ready for Marc to play. Only he can mark it finished.** Launch (H2) and Trophy (H3) wait for his reply.

![Before and after on an iPad](evidence/survey-ipad.jpg)

[Before and after on a phone](evidence/survey-phone.jpg)

## The pictures against the floor plans

H1, H2 and H3 match their plans. Doors, back wall, floor and front edge are where the kit asked. No retry message was needed. Marc asked “any feedback or edits needed from Gemini or can you tweak them? It’s your call.” The Conductor chose no new Gemini art for H:

- The new counter is drawn at an angle. Survey keeps the counter it had, which faces the right way.
- The trophy door is drawn flat. It can be tilted onto the Launch Bay wall in code. This is for Launch.
- The curved screen frame from H4 now holds the Star Map.

[textures.py](textures.py) cuts the sheets. [survey.py](../../revision/survey.py) fits the room.

## What was wrong in Survey, and what changed

| Before | Now |
| --- | --- |
| Flat teal drawing next to the painted Dining Hall | H1 painting, with the same arches, floor and light |
| Two shut doors that slid open, with arrows | Two open archways. The cadet walks along the middle of each |
| Lunch bag, jar and pencil too big beside the cadet | Smaller. The finger targets stay large |
| The cadet stopped in front of the lunch and hid it | The cadet stops beside the lunch and the jar, so the child sees them change |
| Kit’s boots nearly touched the wall, and the cadet looked away when they talked | Kit stands clear of the wall, and the cadet turns to him |
| Sal’s words mention two photos. None were in the room | The same two prints from **See the shore** stand by the jar. Tap them or type `look at photos` |
| Star Map in a boxy frame | Curved screen. Same stars, path, ship and three lights |

No dialogue, maths, reward, card or secret changed.

### After Marc’s first look

He tapped Earth in the Dining Hall and nothing happened, and saw the pencil floating. [loose.py](../../revision/loose.py) lays the pencil and the Dining Hall spoon flat on the floor at a smaller size, and the Dining Hall window now answers with the Dock’s words. The two photos stand on the counter against the wall. The other finds in the painted rooms were looked at and rest on the floor, a shelf or crates.

### After Marc’s replies

- **Observatory** is the new name everywhere a child reads it. Old card reasons and room keys stay the same.
- **Star Map has five flights.** Flight 3 has 5 stars on each path, with safe totals of 35 to 38 and hot totals of 42 to 46. Flight 4 has 6 or 7 stars and Flight 5 has 7 or 8. Their safe path is 39 or 40 and the other is 41. The first miss on a flight gives one recheck. The second goes back to Flight 3, with new numbers for Flights 3 to 5. A finished three-flight trip keeps its log and card. An unfinished one keeps the flights already flown.
- **The window answers.** Look closer shows [Marc’s nebula](originals/H1-window.jpg) (SHA-256 `c2ba8242…9fdc`).
- **Leo** was Kit. The names Kit and Pip were easy to mix up. Leo and Bea now have name tags like Jo’s. [Leo runs the Star Map](../../revision/leo.py). Tap the map or ask Leo. Pip still explains why in Engine Bay and gives the Engine Core.

**First child to play the jar, 24 December.** Marc: “Jar experiment worked.” The child almost gave up, then got very excited on finding the answer. Nothing was changed. Find out where the child got stuck before adding any help.

## Older saves

The painted floor is narrower at the back. A cadet or dropped item from an older save that would now be inside a wall steps straight in. Tested from the build before Survey, and by calculation for every old floor point.

## Phone copy

[page.py](page.py) and [publish.sh](publish.sh) made [the test page](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/rooms/?v=0aacf32f), Pages commit `e3b12706`. Only that new folder changed. It has its own save names. In a full local copy of the site, 66 made-up class and F/G saves were unchanged after playing it. No file was missing and nothing outside the site was called. It starts at the Arrival Dock like the F/G test. It has computer battles only, because classmate practice needs the private server.

## Checks

All on Station.html `4b0caacb…`, listed in [the export record](../../revision/evidence/build.txt).

| Check | Sizes | Result |
| --- | --- | --- |
| Doors filmed both ways: Dining and Survey, Survey and Launch | iPad sideways, iPad upright, phone | Passed |
| Lunch, string, mustard, jar, pencil and grille before and after use, then reload | All three | Passed |
| Star Map with a wrong total, a path that is too hot, leaving halfway, three flights, card and reload | All three | Passed |
| Hidden ladder up, down, up again and reload | All three | Passed |
| Older save at four edges of the old floor. Every old floor point by calculation (7,175) | iPad sideways | Passed. None left inside a wall |
| The 14 routes in [verify.py](../../revision/verify.py), room fixes, five discovery walks, classmate rules, world rules | As written | Passed |
| Phone copy: walk, saves, flight to Voltara and back | Phone and iPad | Passed |
| Phone copy: computer battle | iPad | Passed |

The walls, ceilings and doorways changed on 24 December. All 75 checks passed again on Station.html `a7e9fe7c…`, which is the version on the test page. One check had tapped the part of the shield board that upright screens cut off. It now taps the part a child can see.

Limits: this was a Chromium browser set to iPad and phone sizes, not a real iPad. No fresh AI player has walked Survey. No real class account, save or student data was used.

## Noticed and saved for later

- The look checker’s small points for the final check of every room: Pip’s locker overlaps the corner of the Dock, and the two shore photos in the Observatory stand up on the counter with nothing behind them. The Dock’s front crates overlap the rail by a hair. The crates are Marc’s decision, so they stay.

On the [roadmap](../../ROADMAP.md#noticed-while-fitting-survey). None is new work until Marc says so.

## How things line up

Marc saw a side door that didn’t meet its blue outline, and asked for a checker whose only job is how things look. The [look checker](../../../../.claude/agents/look-checker.md) went through seven rooms twice, before and after things are used.

- **Side doors.** The paintings’ side doors leaned. [arch.py](arch.py) straightens the post, the top and the sill in six paintings, and joins the blue outline to the wall and floor lines.
- **Side walls use one point in the distance.** Marc saw that the shield pictures and the poster didn’t follow the wall, then said the bottom edges should run with the line below them and disappear into one point, as he learned in Grade 4. He was right. The skirting, wall bands and door sills in every painting meet near (1000, -200). The shield board, its pictures, the poster, the light switch and the Store hatch now aim there. So do the Store’s side window and the Dining Hall’s plant box, which Gemini had painted another way ([hang.py](hang.py)). Five paintings had a thin panel line high on the side walls that sloped the wrong way. It’s painted out. [The lines drawn over Shield Bay](evidence/far-point.jpg) · [Before and now](evidence/walls.jpg).
- **No side ceilings.** Kaem saw that the ceiling line goes zigzag. In the paintings it ran down to the back, jumped up at the corner, then went flat. The far point is above the picture, so we look down into the room and a side ceiling can’t show. The side walls now carry on up past the top edge. The blue beam or roof window stays on the back wall.
- **Door tops.** Marc asked why the Arrival Dock doors still looked off at the top. They were 3 to 6 degrees too flat. The far end of each is lifted, so all four edges aim at the point. The front end of the blue panel beside them had the same fault and is fixed too. The look checker then measured the walls. The door tops are within 1.6 degrees of the point, and the things on the walls are within about 2. The Trophy door matches. The Trophy Room painting still has a wood strip high on its side walls that slopes the wrong way. Fix it when that room is fitted. [The Dock with the lines drawn](evidence/ceiling.jpg).
- <a id="doorway-frames"></a>**Doorway frames.** Marc asked why the Launch Bay left door looked off, and why its top left corner looked weird. The blue and silver frame round it stopped partway down the wall. Its gap was wide on one side and thin on the other, and its round corner didn’t match the door’s cut corner. [surround.py](surround.py) redraws the frame in the Dock, Dining Hall, Observatory and Launch Bay. The gap is now even, each corner follows the door’s own corner, and both legs reach the floor. The skirting beside the near leg stood twice as tall as it does past the far leg. It’s now one height. The Trophy Room’s bronze frame has the same fault. Fix it when that room is fitted.
- **Nothing floats or crosses a corner.** [looks.py](../../revision/looks.py) moves or redraws objects in the Dock, Dining Hall, Observatory, Shield Bay, Tunnel and Store. Floor covers follow the floor lines. The chest stands on the floor.
- **Opened things keep their shape.** The Observatory hatch keeps its frame when the cover goes up. The Store curtain hangs from the same rail, open or closed, with the seats’ feet showing under it.
- **Older saves.** A cadet or dropped item where the chest now stands steps out.
- **Small phones.** The front door stays above the text on short screens.

![Store, Shield Bay and Tunnel before and now](evidence/lined-up.jpg)

[A side door before and now](evidence/doorway.jpg)

No find, number, card or secret changed.

Left alone: the battle board in Shield Bay is cut at the edge on an upright screen, because F and G bring that room closer. Dragging or Full room shows all of it. Leo is taller than the cadet because he is a grown-up. The Dock uses a smaller scale for its ship. A faint doorstep outline is part of the Shield painting. Shadows are soft in some paintings and hard in others.

**For the rooms still to come:** the later rooms’ back walls are narrower, so check that objects don’t cross the corners. Stands must reach the floor line. Trophy’s card should lie flat, its cup is too big and its beach picture should be smaller. Its framed photo shows the old doors.

## Launch Bay

Marc said “Ok. Do it” on 24 December: fit the picture, and keep it off his link until he had played the jar. After playing it he said, “Do launch bay”. It is in [launchbay.py](../../revision/launchbay.py) and is now part of the main build.

[door.py](door.py) tilts the flat H5 door onto the right wall, shut and open. Its lower corners stand on the line where the wall meets the floor.

![Launch Bay before and after on an iPad](evidence/launch-ipad.jpg)

![Launch Bay before and after on a phone](evidence/launch-phone.jpg)

| Before | Now |
| --- | --- |
| Flat blue drawing, two shut doors and arrows | H2 painting. The cadet walks through the open arch |
| Radio nearly as tall as the cadet, over the window | Radio on the end of the station’s counter |
| Flight desk floating in front of the window | H4 flight desk on the floor. Same star, slot and small light |
| Cannon screen floating in front of the window | H4 cannon control on the floor. It points at two targets on a post. Same yellow play button, green tick and gold stars |
| Photo on thin wooden legs, out on the floor | A small framed photo on the back wall, above the radio. Same photo, words and number. A tap opens it big |
| Flat battle screen, out on the floor | H5 frame on two feet, against the back wall as in the class game. Same words and cards |
| Plain floor | The class game’s round launch pad and its twelve running lights, bigger, painted on the H2 floor by [pad.py](pad.py). The lights stay off when an iPad is set to reduce motion |
| Cup drawn on a sliding door | H5 blue door with a cup, handle and keyhole. It opens onto a dark passage and shows no trophies |

Checks at iPad sideways, iPad upright and phone sizes: every door both ways, the blue door from string to key to Trophy Room and back, each thing before and after use, a reload at each step, and standing beside and behind each thing. Older saves that would have opened inside the cannon control or the star desk now step clear. All 56,617 old standing spots now open on clear floor.

The look checker went over it before Marc saw it. It found the photo squeezed, the photo’s close-up in a different frame, the play button over the edge of its screen, no outline on the blue door, and the radio cabinet’s top drawn as if from straight in front. All are fixed. After the launch pad went in it looked again. The lights round the pad looked like balls, and the battle cards touched the edge of their screen. Both are fixed.

All 107 test runs passed on Station.html `a66919b7…`, the build that’s on his link. One of them tried 400 standing spots in each of the 12 rooms, and the game could open again from every one. A real iPad hasn’t been checked.

**The game could refuse to open again.** The agent fitting Navigation Bay found this on 24 December. When the private game opens, it checks that the saved spot can be walked to from every door. Beside some walls and corners the route finder failed, the page stopped, and the save kept it that way. In the Dock, walk to (446, 803) and reload. Of 4,800 clear spots tried on the build that was on Marc’s link that morning, 19 did this, in six rooms. The class game doesn’t have this check.

[routes.py](../../revision/routes.py) helps the route finder reach those spots. If a saved spot still fails the check, the cadet opens at the room’s starting spot, and the game opens. The same goes for a thing left on the floor.

**The station map on a small phone.** “Observatory” lost its first and last letters in a short, narrow window, and “Weapons Bay” touched the edge. [mapfit.py](../../revision/mapfit.py) puts the picture above the name there. Every name now fits at 12 window sizes.

**Played with no instructions.** Marc asked, “Can you have an agent play it with no instructions”. On 24 December an agent that could only see and touch the screen started just inside Launch Bay with a new cadet. It made 85 moves. It chose the battle first, then Nia’s test, the blue door and the radio. It never touched the photo, star desk, window or Map, so those need another player. It wasn’t a clean test, because the project’s notes load for every agent.

- Leaving a battle, coming back to it and closing the game all kept its place.
- It said the battle’s **Leave** did nothing. That was the test setup: the game asks “Leave the battle? It is saved. You can finish it later.” and the setup answered No. Checked again with both answers. It works.
- A hit of 30 took one heart. That’s Marc’s rule: the defender may put the whole hit on one weak part.
- It never worked out what the launch pad was. The class game has LAUNCH PAD written on the floor. Marc said yes to painting it on the new one. Done, flat on the hatch.
- The corner said “Nia’s safety test”. The task that opens is called “Weapons Coding”. Marc saw the old and new words and said, “Ok”. [niawords.py](../../revision/niawords.py) uses both names, and mentions Finished only once there is a Finished button.
- Marc said, “Fix the problems it found.” [battlelook.py](../../revision/battlelook.py) fixes four pictures in the battle, in the private build only: the shield’s name was cut off on an iPad held sideways, the part’s name showed through “GIVE IT UP? tap again”, “cannot defend” touched its box, and the shield’s white cracks crossed the sums. No rule, card, number or word changed. The class game still has them.

**A whole battle.** Marc asked for the same agent to finish a battle. Its first one was lost when the test iPad closed, so it played a new one and won in 12 rounds.

- **Good:** spreading 10 damage so all five parts lived with 1 heart each. A shield of 25 stopping exactly 25. Bringing the Engine back. It felt its choices mattered more than luck.
- **Many taps, by its own choice:** round 7 took 15 taps to place 10. Its parts had 3, 2, 2, 5 and 3 hearts, and it wanted all five to live, so only blocks of 1 fitted. One tap of the 10 would have done it for the loss of one part. Marc questioned this one, and nothing changed.
- **The end felt the same each round.** From round 9, a hit of any size cost one weak part. That’s Marc’s rule, so nothing changed.
- **After winning**, the room didn’t say you won. It now says “You won! You are back in the Launch Bay. You have 2 practice battles left.”
- **“It breaks. The rest goes through.”** showed even when a shield stopped the whole hit. It now says “It breaks. Nothing gets through.” Marc saw both pairs of words and said, “Yes”. Over 2,500 battles, computer against computer, every result matched the class game’s.

No maths, card or secret changed. The runway window now answers when tapped. Marc agreed its words: “That’s the runway. When your ship is ready, you’ll take off from here!”

## Trophy Room

**Fitted on 24 December. It is not on Marc’s link yet.** The code is [trophyroom.py](../../revision/trophyroom.py). The painting is made by [trophy.py](trophy.py).

![Before and after on iPad](evidence/trophy-ipad.jpg)

[Before and after on a phone](evidence/trophy-phone.jpg)

- **The painting.** A strip on both wood walls sloped the wrong way. The planks now run straight up. The bronze frame follows the door’s shape and stands on the floor. The floor had the outline of a second door, so that is gone.
- **The trophy** was taller than the cadet and stood in the air. It is now a real cup’s size, on the wooden stand from H5.
- **The two photos** floated in front of a window. They hang on the wall in the brass frame from H4. A tap still opens each one big.
- **The moon card** stood on its edge. It lies flat on the floor.
- No words, finds, card or save rules changed.

**Checked** at iPad sideways, iPad upright and two phone sizes. The real way in was played on three of them: magnet, string, key, blue door, Trophy Room, back out and a reload. All 12 rooms passed 400 spots each. Every floor spot from the released build lands on today’s floor. No errors. Not checked on a real iPad.
