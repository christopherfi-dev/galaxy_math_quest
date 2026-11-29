# Chronosia in Gemini, in batches

**Date:** 29 November 2026. **From:** the painted rooms thread. **For:** Marc, to run in Google Gemini.
**Made by** `checks/rooms_gemini_batches.py`. It copies all 42 boxes word for word from the Chronosia prompt book (`GMQ_Chronosia_Prompts_v1_2026-11-29.md`) and arranges them into Gemini batches. `checks/rooms_gemini_batches_test.py` proves it: it reads this file and the book and finds every box in the book. The book stays the place for what each picture is for. This file only says how to send them. Stardust is not in it: its own prompt book (section 6d) lists what is still to make.

---

## Marc's calls (each with my pick; 6 is new on 30 November)

1. **The Tower Square redo (KB2r).** CT2 already works. *My pick: skip it.* Running it costs 2 minutes, and its evening copy then waits for it.
2. **More evening copies.** Today: six (the Landing Field, Tower Square, the Hollow Tree, the Council Hall, Tick Lane and the tower-top view). The other screens get the game's dusk tint. Every screen would add 13 pictures (about 26 minutes), one at a time. *My pick: keep six.* The tint is enough for screens a child walks through; the six are where the evening is the story.
3. **A new small sheet, KX7** (a rope with a hook, Sara's time capsule, a pendulum). The game uses all three, and no sheet has them (section 4). *My pick: make it* (one picture, 2 minutes).
4. **Batch size.** *My pick: at most 7 pictures a message.* Your Stardust batch 1 was 7, and all 7 were kept. If Gemini starts to join pictures or drift, go down to 4.
5. **What Chronosians look like** (KQ1 to KQ4 carry it: "friendly grown-ups of many shapes and skin colours, some with one eye and some with three ..."). It is my [Proposal]. *My pick: as written.* Change it before the people batch if you want another look.
6. **A plants-and-rocks sheet, KX8** (six trees, six small things), so the game can give each outdoor screen its own trees at the sides and front corners, some swaying (your words of 29 November). *My pick: make it* (one picture, 2 minutes; twice if Gemini crowds the twelve). The game's side of it is on the test page with stand-in shapes.

## 0. How a batch works

- **One Gemini message asks for several pictures.** Copy one grey box, attach what it says, and send. Gemini makes the pictures one after another.
- **The attachments go with every picture in the message.** So a batch holds only pictures that need the same attachments.
- **Download each picture on its own,** with the download button on that picture. That keeps it full size (2730 × 1536). "Download all" makes them smaller (1344 × 756) [Source: found by the main thread, 28 November; prompt book 6c].
- **Name each picture by its code,** for example `KA2.png`, `KB1-evening.png`. In a batch, Gemini writes the code above each picture.
- **Zip them yourself,** and put the zip in your Drive folder **"Galaxy Math Quest / Gemini images"**.
- **Use the NEW chat,** where you made CT1, CT2 and CT3 (its outlines are nearest the station's). Do not mix Chronosia into the Stardust chat.
- **If one picture in a batch fails,** redo only that code, alone, with the same attachments. Find its own box in its prompt book (search for the code), or copy its "Picture k" part from the batch box. Do not redo the whole batch.
- **If Gemini makes fewer pictures than asked,** or puts two in one, write: "Now make pictures 4 to 6, each on its own." (with the numbers it missed).

## 1. The batch rules

- **Nothing in a batch depends on another picture in the same batch.** Each picture needs only the attached pictures.
- **An evening copy waits for its daytime picture.** It attaches that picture, so it can only be made once the daytime one is saved and checked.
- **Redos and evening copies go one at a time.** Each attaches only the picture being changed, and each needs a different one. Gemini could be given several attachments with "picture 1 goes with box 1", but if it mixes them up it redraws the wrong room, and that is hard to see at a glance. One at a time costs only the pasting. *I chose one at a time for that reason* [Proposal].
- **At most 7 pictures a batch** [Source: your batch 1 of 7, all kept]. Most batches here are 4 to 7.
- **Magenta sheets and scenes are in different batches,** even when they attach the same pictures, so a sheet does not pick up a sky, or a scene a magenta floor [Proposal].
- **Each grey box is complete.** A batch box starts with one short request (my [Proposal]); after it, each picture's words are exactly its box in the prompt book.

## 2. The order

1. **KD3 first:** the Cave Mouth redo. It is holding up the test page (Cave Mouth joins east of the Landing Field). KB2 next only if you choose to run it (call 1).
2. **Then the rest of Chronosia,** in the new chat: the main road first, then the inside places and the people, then the rest of the valley, then the creatures and things. **The evening copies last,** each after its daytime picture.
3. **Count:** 42 pictures, the book's 42 (41 without KB2r), plus KX7 and KX8 if you agree. Each appears once (the check proves it).

## 3. The steps, in order

**Attach for outdoor pictures and magenta sheets:** the dark Docking Bay and `CT1_new_chat`. **For inside places:** the Docking Bay only. **For a redo or an evening copy:** only the picture being changed. (Each step says which.)

### Step 1. The Cave Mouth redo (holding up the test page) (one picture, about 2 minutes)

**Attach:** `CT3_new_chat`.  **Save as:** `KD3.png`.
*Why this way:* it changes one picture, so it goes alone. [Source: prompt book, sitting 1]

<!-- step 1; book: chronosia; codes: KD3r -->
```
Try again. Keep the cave, the rock face, the flat rock and the stones exactly the same, but the river must not run down the left side: it runs only far at the BACK, across the picture behind the rocks. The sandy ground runs off the LEFT and RIGHT edges of the picture. Change nothing else. No text, letters or numbers.
```

### Step 2. Optional: the Tower Square redo (one picture, about 2 minutes)

**Attach:** `CT2_new_chat`.  **Save as:** `KB2.png`.
*Why this way:* optional; CT2 already works. My pick: skip it. [Source: prompt book; the skip is my Proposal]

<!-- step 2; book: chronosia; codes: KB2r -->
```
Try again. Keep everything exactly the same, but take away the low stone walls and the bushes on the left and right: the cobbles run off the LEFT and RIGHT edges of the picture as two wide paths. Keep the benches at the sides, turned along the paths. Change nothing else. No text, letters or numbers.
```

### Step 3. The main road and the middle row (a batch of 5, about 10 minutes)

**Attach:** the Docking Bay and `CT1_new_chat`.  **Save as:** `KA2.png`, `KB4.png`, `KB1.png`, `KB3.png`, `KN2.png`.
*Why this way:* outdoor screens, the same two attachments. [Proposal: the grouping]

<!-- step 3; book: chronosia; codes: KA2 KB4 KB1 KB3 KN2 -->
```
Please make 5 separate pictures, one after another, in this order. Each one is its own picture: never put two in one picture. Use the attached pictures for every one of them. Above each picture, in the chat and not in the picture, write its code.

Picture 1 of 5 (KA2):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a grassy hilltop. At the back, a round stone hut with a wide wooden door and a thin aerial on its roof: the Quake Station. On the left, an old tree stump with many rings. In the open middle-left, an old stone sundial on a short pillar, with NO shadow at all. Ways out: a path runs off the LEFT edge of the picture, about three quarters of the way down; a path runs off the RIGHT edge of the picture, about three quarters of the way down; a path runs down off the BOTTOM edge of the picture, in the middle. The hut's door stands at the back of the open ground and is tall: taller than a child and a half.

Picture 2 of 5 (KB4):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a grand hall of tall white pillars stands at the back, with wide steps up to a tall open doorway. In front of it, on the left, a wooden board on two posts, blank; on the right, a small notice post, blank. Ways out: a path runs off the LEFT edge of the picture, about three quarters of the way down; a path runs back into the distance through a gap at the back (past the side of the hall); a path runs down off the BOTTOM edge of the picture, in the middle. The hall's doorway is tall: taller than a child and a half.

Picture 3 of 5 (KB1):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a huge, very old tree stands at the back left, with a big hollow in its trunk at a child's height. Inside the hollow hang many tiny clocks on strings, all with blank faces. Soft moss and roots around it. On the right, open grass. Ways out: a path runs off the LEFT edge of the picture, about three quarters of the way down (towards a lane of houses); a path runs off the RIGHT edge of the picture, about three quarters of the way down; a path runs back into the distance through a gap at the back; a path runs down off the BOTTOM edge of the picture, in the middle.

Picture 4 of 5 (KB3):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a crossing of paths on open grass. At the back, a small round house with a pointed roof and round windows, its door open; maps can be glimpsed on the walls inside, but they are only coloured shapes, with no writing. Ways out: a path runs off the LEFT edge of the picture, about three quarters of the way down; a path runs off the RIGHT edge of the picture, about three quarters of the way down; a path runs back into the distance through a gap at the back; a path runs down off the BOTTOM edge of the picture, in the middle.

Picture 5 of 5 (KN2):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a narrow lane of small, cosy stone houses on both sides, with round windows and coloured doors. Over every door hangs a small round clock with a blank face and no hands. A few faces of children are pressed to the windows, looking out. In one sunny patch of the lane, a washing line with a few dripping clothes. A small bakery with a wide window at the back. Ways out: a path runs off the RIGHT edge of the picture, about three quarters of the way down (towards the hollow tree); a path runs back into the distance through a gap at the back; a path runs down off the BOTTOM edge of the picture, in the middle. Keep the drawing style of the attached pictures, but NOT their trees, hills or clouds: give this place its own trees, its own skyline and its own clouds.
```

*In this batch:* KA2 Quake Hill; KB4 Council Hall; KB1 Hollow Tree; KB3 Chart House; KN2 Tick Lane.

### Step 4. Inside places (a batch of 6, about 12 minutes)

**Attach:** the Docking Bay.  **Save as:** `KP1.png`, `KP2.png`, `KP3.png`, `KP5.png`, `KP6.png`, `KP7.png`.
*Why this way:* inside, the Docking Bay only. [Proposal: the grouping]

<!-- step 4; book: chronosia; codes: KP1 KP2 KP3 KP5 KP6 KP7 -->
```
Please make 6 separate pictures, one after another, in this order. Each one is its own picture: never put two in one picture. Use the attached pictures for every one of them. Above each picture, in the chat and not in the picture, write its code.

Picture 1 of 6 (KP1):
Draw the inside of the old Clock Tower: a round stone room. On the back wall, a big wooden board holding eight small round clock frames, all with blank faces and no hands. Behind them, a few big brass gears. On the right, a heavy wooden door to a spiral stair, shut. A wooden stool by the left wall. Match the attached Docking Bay picture's drawing style and camera exactly: the same hand-drawn cartoon style with clean dark outlines and soft painted shading, seen from the front and a little above, like a stage with its front wall taken away. The back wall meets the floor about 40% of the way down; the side walls slant in. Keep the middle of the floor open, with tall furniture against the walls. The bottom eighth of the picture is plain floor. Wide 16:9 picture. Warm afternoon light. No people, no animals, no small loose objects. No text, letters or numbers anywhere: every screen, board, chart, plate, dial and clock face is blank.

Picture 2 of 6 (KP2):
Draw the inside of a round stone hut: on the left, a desk with a thick closed log book; in the middle back, a small machine with a needle resting on a long roll of paper, the paper blank; on the right, a tall machine of shining brass coils with one big switch and two blank round dials. Match the attached Docking Bay picture's drawing style and camera exactly: the same hand-drawn cartoon style with clean dark outlines and soft painted shading, seen from the front and a little above, like a stage with its front wall taken away. The back wall meets the floor about 40% of the way down; the side walls slant in. Keep the middle of the floor open, with tall furniture against the walls. The bottom eighth of the picture is plain floor. Wide 16:9 picture. Warm afternoon light. No people, no animals, no small loose objects. No text, letters or numbers anywhere: every screen, board, chart, plate, dial and clock face is blank.

Picture 3 of 6 (KP3):
Draw the inside of a grand hall of tall white pillars: a round wooden table in the middle back, with four chairs; on the left, a big closed book on a wooden stand; on the back wall, a long blank board for a timetable; on the right wall, a very long blank board for a line of history. Match the attached Docking Bay picture's drawing style and camera exactly: the same hand-drawn cartoon style with clean dark outlines and soft painted shading, seen from the front and a little above, like a stage with its front wall taken away. The back wall meets the floor about 40% of the way down; the side walls slant in. Keep the middle of the floor open, with tall furniture against the walls. The bottom eighth of the picture is plain floor. Wide 16:9 picture. Warm afternoon light. No people, no animals, no small loose objects. No text, letters or numbers anywhere: every screen, board, chart, plate, dial and clock face is blank.

Picture 4 of 6 (KP5):
Draw the inside of a cave, as if lit by a lantern: rough rock walls, water drips from the roof, a smooth flat slab of rock on the left wall (blank), and a small stone water clock beside it. On the right, a passage leads down to a round door made of big interlocking gears. Daylight comes in from the way in on the left. Match the attached Docking Bay picture's drawing style and camera exactly: the same hand-drawn cartoon style with clean dark outlines and soft painted shading, seen from the front and a little above, like a stage with its front wall taken away. The back wall meets the floor about 40% of the way down; the side walls slant in. Keep the middle of the floor open, with tall furniture against the walls. The bottom eighth of the picture is plain floor. Wide 16:9 picture. Warm afternoon light. No people, no animals, no small loose objects. No text, letters or numbers anywhere: every screen, board, chart, plate, dial and clock face is blank.

Picture 5 of 6 (KP6):
Draw a low room under a hill: gears turn on every wall; one wall is covered in pinned papers, all blank; a long dusty workbench; an empty wooden chair with a dusty coat hanging on it; a small door in the far right wall; a smooth stone panel by the door, blank. Dust on everything. Match the attached Docking Bay picture's drawing style and camera exactly: the same hand-drawn cartoon style with clean dark outlines and soft painted shading, seen from the front and a little above, like a stage with its front wall taken away. The back wall meets the floor about 40% of the way down; the side walls slant in. Keep the middle of the floor open, with tall furniture against the walls. The bottom eighth of the picture is plain floor. Wide 16:9 picture. Warm afternoon light. No people, no animals, no small loose objects. No text, letters or numbers anywhere: every screen, board, chart, plate, dial and clock face is blank.

Picture 6 of 6 (KP7):
Draw a small stone room at the top of a stair: a lamp fixed to the wall, glowing; a round stone door on the left leading out to the hills; a stair going down on the right. Match the attached Docking Bay picture's drawing style and camera exactly: the same hand-drawn cartoon style with clean dark outlines and soft painted shading, seen from the front and a little above, like a stage with its front wall taken away. The back wall meets the floor about 40% of the way down; the side walls slant in. Keep the middle of the floor open, with tall furniture against the walls. The bottom eighth of the picture is plain floor. Wide 16:9 picture. Warm afternoon light. No people, no animals, no small loose objects. No text, letters or numbers anywhere: every screen, board, chart, plate, dial and clock face is blank.
```

*In this batch:* KP1 The Clock Tower, inside; KP2 The Quake Station, inside; KP3 The Council Hall, inside; KP5 The Dark Cave; KP6 The Clockmaker's Workshop; KP7 The Lamp Room.

### Step 5. People (a batch of 4, about 8 minutes)

**Attach:** the Docking Bay and `CT1_new_chat`.  **Save as:** `KQ1.png`, `KQ2.png`, `KQ3.png`, `KQ4.png`.
*Why this way:* cut-outs on magenta, kept apart from scenes. [Proposal: the grouping]

<!-- step 5; book: chronosia; codes: KQ1 KQ2 KQ3 KQ4 -->
```
Please make 4 separate pictures, one after another, in this order. Each one is its own picture: never put two in one picture. Use the attached pictures for every one of them. Above each picture, in the chat and not in the picture, write its code.

Picture 1 of 4 (KQ1):
In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, draw two Chronosians. The Tower Keeper: old, with kind eyes, a ring of keys at the belt. The Quake Watcher: three tired eyes, a pencil behind one ear. Draw each four times: from the front, the back, the left side and the right side. Chronosians [Proposal; Marc may change it]: friendly grown-ups of many shapes and skin colours, some with one eye and some with three, in long coats or robes with brass buttons and small clock shapes sewn on. Spread out and not touching. No shadows on the background. No text, letters or numbers.

Picture 2 of 4 (KQ2):
In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, draw four Chronosians standing in a row, seen from the front: Sara, the Senior Historian, holding a very old rolled map; Tim, Head of Astro-Tech, with one big eye and star charts poking out of every pocket; Alex, of Prehistoric and Robotic Studies, with a small robot dog at his feet; and Zara, the Quantum Physics Director, gazing up at something that is not there. Chronosians [Proposal; Marc may change it]: friendly grown-ups of many shapes and skin colours, some with one eye and some with three, in long coats or robes with brass buttons and small clock shapes sewn on. Spread out and not touching. No shadows on the background. No text, letters or numbers.

Picture 3 of 4 (KQ3):
In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, draw eight young Chronosian runners in a row, seen from the front, each in a runner's tunic of a different colour (peach, rose, lilac, sky blue, mint, gold, coral, teal); and, apart, an old climber with a rope over her shoulder and a walking stick. Chronosians [Proposal; Marc may change it]: friendly grown-ups of many shapes and skin colours, some with one eye and some with three, in long coats or robes with brass buttons and small clock shapes sewn on. Spread out and not touching. No shadows on the background. No text, letters or numbers.

Picture 4 of 4 (KQ4):
In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, draw: a family of two Chronosian parents holding a newborn baby wrapped in a blanket; a baker in a flour-dusted apron holding a round loaf; and four Chronosian children ready to play, one of them pointing at her own shadow. Each seen from the front. Chronosians [Proposal; Marc may change it]: friendly grown-ups of many shapes and skin colours, some with one eye and some with three, in long coats or robes with brass buttons and small clock shapes sewn on. Spread out and not touching. No shadows on the background. No text, letters or numbers.
```

*In this batch:* KQ1 The Tower Keeper and the Quake Watcher; KQ2 The Council of Timekeepers; KQ3 The runners and the old climber; KQ4 The family, the baker and the children.

### Step 6. The top row, the grove and the tower-top view (a batch of 6, about 12 minutes)

**Attach:** the Docking Bay and `CT1_new_chat`.  **Save as:** `KA1.png`, `KA3.png`, `KA4.png`, `KN3.png`, `KP4.png`, `KP8.png`.
*Why this way:* outdoor scenes, the same two attachments. [Proposal: the grouping]

<!-- step 6; book: chronosia; codes: KA1 KA3 KA4 KN3 KP4 KP8 -->
```
Please make 6 separate pictures, one after another, in this order. Each one is its own picture: never put two in one picture. Use the attached pictures for every one of them. Above each picture, in the chat and not in the picture, write its code.

Picture 1 of 6 (KA1):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: the foot of the Backward Mountain: a tall mountain rises at the back left, and strangely its top is green and young, with small new trees, while its foot is old and grey. A narrow trail starts up the mountain at the back. On the right, a tiny wooden climbers' hut with its door open and a small blank board beside it. Ways out: a path runs off the RIGHT edge of the picture, about three quarters of the way down; a path runs down off the BOTTOM edge of the picture, in the middle; the mountain trail climbs away at the back left.

Picture 2 of 6 (KA3):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a quiet wood. Trees stand thick along the back, with ONE dark gap between two old trees, just wide enough to walk into: it leads to a hidden glade. On the right, a tall post with a round dial on top: the dial is blank, with no needle. Ways out: a path runs off the LEFT edge of the picture, about three quarters of the way down; a path runs off the RIGHT edge of the picture, about three quarters of the way down; a path runs down off the BOTTOM edge of the picture, in the middle; the gap between the trees at the back.

Picture 3 of 6 (KA4):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a broken arch of white stone stands at the back: one side still up, the top fallen in big smooth blocks on the grass. The blocks are plain and smooth. On the right, a small tree with round golden-orange fruit. Far at the back right, a grey hill with a small round stone door in it, shut. Ways out: a path runs off the LEFT edge of the picture, about three quarters of the way down; a path runs down off the BOTTOM edge of the picture, in the middle; a path runs off the RIGHT edge of the picture, about three quarters of the way down (towards a lookout).

Picture 4 of 6 (KN3):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a grassy cliff edge high above a wide valley. Far away below and beyond, ONE other valley lies under its own single stripe of sky, a different colour, with tiny houses. A low wooden rail runs along the cliff edge at the back. One windswept tree on the right. Ways out: a path runs off the LEFT edge of the picture, about three quarters of the way down; a path runs down off the BOTTOM edge of the picture, in the middle. Show only one far valley, not many. Keep the drawing style of the attached pictures, but NOT their trees, hills or clouds: give this place its own trees, its own skyline and its own clouds.

Picture 5 of 6 (KP4):
Draw a hidden glade on Planet Chronosia in soft afternoon light, seen like a stage: tall trees all round, a very old tree on the left, and a still, dark pond on the right, so still it looks like glass. Soft grass in the middle. A gap between the trees at the front left is the way out. Same hand-drawn cartoon style as the attached pictures. The sky, if it shows, is in clear stripes. Wide 16:9. No people, no animals. No text, letters or numbers.

Picture 6 of 6 (KP8):
Draw the view from the top of the Clock Tower on Planet Chronosia, looking out over a wide land at sunset: in the near middle, our valley with a river, a bridge, a little hall with pillars and green woods; beyond it, eight valleys spread out to the far hills, each under its own stripe of the sky, each stripe a different colour. A stone parapet runs along the bottom of the picture. Same hand-drawn cartoon style as the attached pictures. Wide 16:9. No people. No text, letters or numbers. Keep the drawing style of the attached pictures, but NOT their trees, hills or clouds: give this place its own trees, its own skyline and its own clouds.
```

*In this batch:* KA1 Mountain Foot; KA3 The Meter Wood; KA4 White Arch; KN3 The Lookout; KP4 Tortoise Grove; KP8 The tower top: the view.

### Step 7. The river (a batch of 7, about 14 minutes)

**Attach:** the Docking Bay and `CT1_new_chat`.  **Save as:** `KC1.png`, `KC2.png`, `KC3.png`, `KC4.png`, `KN1.png`, `KD1.png`, `KD4.png`.
*Why this way:* the river screens together, so the water matches. [Proposal: the grouping]

<!-- step 7; book: chronosia; codes: KC1 KC2 KC3 KC4 KN1 KD1 KD4 -->
```
Please make 7 separate pictures, one after another, in this order. Each one is its own picture: never put two in one picture. Use the attached pictures for every one of them. Above each picture, in the chat and not in the picture, write its code.

Picture 1 of 7 (KC1):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a riverbank. A wide river runs ACROSS the picture from left to right, about three quarters of the way down; below it, the bottom eighth is the plain near bank. The open grassy bank where one walks lies between the far trees and the river, in the middle of the picture. The water on the left rushes white and fast. In the middle, an old stone bridge starts on the bank and crosses the river towards the viewer, running off the bottom edge. Ways out: a path runs off the LEFT edge of the picture along the grassy bank, about 60% of the way down, above the river (towards the rapids); a path runs off the RIGHT edge of the picture along the grassy bank, about 60% of the way down, above the river; a path runs back into the distance through a gap at the back; the bridge crosses the river and runs off the BOTTOM edge.

Picture 2 of 7 (KC2):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a quiet grassy bank. A wide river runs ACROSS the picture from left to right, about three quarters of the way down; below it, the bottom eighth is the plain near bank. The open grassy bank where one walks lies between the far trees and the river, in the middle of the picture. A few reeds at the water's edge. Low trees at the back. Ways out: a path runs off the LEFT edge of the picture along the grassy bank, about 60% of the way down, above the river; a path runs off the RIGHT edge of the picture along the grassy bank, about 60% of the way down, above the river; a path runs back into the distance through a gap at the back.

Picture 3 of 7 (KC3):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a sunny bank by the river. A wide river runs ACROSS the picture from left to right, about three quarters of the way down; below it, the bottom eighth is the plain near bank. The open grassy bank where one walks lies between the far trees and the river, in the middle of the picture. An open patch of short grass in the middle of the bank, with nothing on it. A few rocks at the sides. Ways out: a path runs off the LEFT edge of the picture along the grassy bank, about 60% of the way down, above the river; a path runs off the RIGHT edge of the picture along the grassy bank, about 60% of the way down, above the river; a path runs back into the distance through a gap at the back.

Picture 4 of 7 (KC4):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a stone terrace by the river. At the back right, a tall ring of carved stone, as tall as two grown-ups, standing upright: the time portal, with a faint shimmer inside the ring. Beside it, a tall plain standing stone with one flat, smooth face. A wooden stand with a closed book on it. A wide river runs ACROSS the picture from left to right, about three quarters of the way down; below it, the bottom eighth is the plain near bank. The open grassy bank where one walks lies between the far trees and the river, in the middle of the picture. On the LEFT side, a shelf of flat stepping stones crosses the river towards the viewer, a ford, and runs off the bottom edge. Ways out: a path runs off the LEFT edge of the picture along the grassy bank, about 60% of the way down, above the river; a path runs back into the distance through a gap at the back; the ford of flat stones on the left crosses the river and runs off the BOTTOM edge.

Picture 5 of 7 (KN1):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a fast river rushes across the middle of the picture from left to right, white and foaming over rocks. A few flat stones stick up through the spray in an uneven, wandering line, half hidden by foam and reeds, so they are easy to miss. Grassy banks before and beyond. Ways out: a path runs off the RIGHT edge of the picture, about three quarters of the way down on the near bank; the far bank at the back, reached only over the stones. The stones must NOT make a neat line or a pattern: they wander, and some are half hidden.

Picture 6 of 7 (KD1):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: the near bank of the river. At the back, the river runs across the picture, and an old stone bridge comes from it straight towards the viewer, landing in the middle of the ground. On the left, a small, perfectly still pool reflecting the striped sky. Ways out: a path runs off the LEFT edge of the picture, about three quarters of the way down (towards the rapids); a path runs off the RIGHT edge of the picture, about three quarters of the way down; the bridge at the back leads up and over the river.

Picture 7 of 7 (KD4):
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: the near bank of the river, which runs across the BACK of the picture. On the riverbank at the back right, a short wooden post stands far out in the deep water. Beside the river, a small wooden wheel turned by the water, with a blank dial on it. In the open ground, a ring of old grey stones around a flat patch of earth. On the far right, a big nest of twigs on the ground, empty. On the LEFT, a shelf of flat stepping stones crosses the river at the back, a ford, well away from the post. Ways out: a path runs off the LEFT edge of the picture, about three quarters of the way down; the ford of flat stones at the back left leads over the river.
```

*In this batch:* KC1 The Bridge; KC2 River Walk; KC3 Tin Box Bank; KC4 Portal Terrace; KN1 The Rapids; KD1 Still Pool; KD4 Ring of Stones.

### Step 8. Creatures and things (a batch of 6, about 12 minutes)

**Attach:** the Docking Bay and `CT1_new_chat`.  **Save as:** `KX1.png`, `KX2.png`, `KX3.png`, `KX4.png`, `KX5.png`, `KX6.png`.
*Why this way:* cut-outs on magenta. [Proposal: the grouping]

<!-- step 8; book: chronosia; codes: KX1 KX2 KX3 KX4 KX5 KX6 -->
```
Please make 6 separate pictures, one after another, in this order. Each one is its own picture: never put two in one picture. Use the attached pictures for every one of them. Above each picture, in the chat and not in the picture, write its code.

Picture 1 of 6 (KX1):
In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, draw a gentle Temporal Tortoise: its shell has rings like a clock with no hands. Draw it five times: from the front, the back, the left side, the right side, and once tucked into its shell. Then, apart, a big nest of twigs with pale eggs in it, and the same nest with three tiny tortoises hatching. Spread out and not touching. No shadows on the background. No text, letters or numbers.

Picture 2 of 6 (KX2):
In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, draw a friendly Clockwork Cougar made of polished brass, with a small round clock set in its chest (blank face) and a tail that hangs like a pendulum. Draw it six times: sitting still like a statue; standing from the front, the back, the left side and the right side; and sitting on guard, alert. Spread out and not touching. No shadows on the background. No text, letters or numbers.

Picture 3 of 6 (KX3):
In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, draw: a small round bird flying, seen from the side, twice: wings up, and wings down; a striped fish jumping, seen from the side, twice: nose up, and nose down; four leaves, two green and two golden; two small striped clouds. Spread out and not touching. No shadows on the background. No text, letters or numbers.

Picture 4 of 6 (KX4):
In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, draw: a fluffy cat curled up asleep, twice: once asleep, once in the middle of a big yawn; and a small, shy furry digger creature, twice: peeking out of a hole with only its eyes showing, and sitting up outside it. Spread out and not touching. No shadows on the background. No text, letters or numbers.

Picture 5 of 6 (KX5):
In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, draw these things separately: a small brass key shaped like a gear; a small tin box with a lid; a glass bottle with a rolled paper inside; a broken lantern with smashed glass; the same lantern mended and glowing; a small round glowing stone; a coiled spring of bright metal; a round golden-orange fruit; a flat warm stone with heat shimmering above it; a loaf of round bread. Spread out and not touching. No shadows on the background. No text, letters or numbers.

Picture 6 of 6 (KX6):
In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, draw: a small wooden rowing boat with a tin box tied in it, seen from the side; and a very old rolled-out map with simple drawings of an arch, a ring of stones, a cave and a big tree, and no writing. Spread out and not touching. No shadows on the background. No text, letters or numbers.
```

*In this batch:* KX1 Temporal Tortoise; KX2 Clockwork Cougar; KX3 Birds, fish and leaves; KX4 Tick Lane's cat and the digger; KX5 Things to find; KX6 The Clockmaker's boat and Sara's map.

### Step 9. New, if Marc agrees: the hook, the capsule and the pendulum (one picture, about 2 minutes)

**Attach:** the Docking Bay and `CT1_new_chat`.  **Save as:** `KX7.png`.
*Why this way:* not in the book yet (section 4). [Proposal: new sheet]

<!-- step 9; book: chronosia; codes: KX7 -->
```
In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, draw these things separately: a coil of rope with a small iron hook tied to one end; the same rope thrown out straight, with the hook flying at its end; a small, old, round metal time capsule with a tight lid and a carrying handle, a little dented; a brass pendulum, a long thin rod with a round shiny weight at the bottom, hanging straight. Spread out and not touching. No shadows on the background. No text, letters or numbers.
```

### Step 10. New, if Marc agrees: trees, bushes, rocks and flowers (one picture, about 2 minutes)

**Attach:** the Docking Bay and `CT1_new_chat`.  **Save as:** `KX8.png`.
*Why this way:* not in the book yet (section 4); one sheet of twelve, so the trees get the top half. [Proposal: new sheet, 30 November]

<!-- step 10; book: chronosia; codes: KX8 -->
```
In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, draw twelve plants and rocks for the outdoor screens, each one whole and standing upright on its own flat base, seen from the front and a little above like the attached Landing Field. Along the top half, in a row, six trees, each as tall as the top half: a tall, slim, dark green tree shaped like a candle flame; a wide tree with a flat top like an open umbrella, on a thin, bent trunk; a weeping tree with long pale green branches hanging down like a curtain; a round tree covered in rose-pink blossom; a tree with golden autumn leaves; an old tree whose trunk twists round and round like a spring, with a small crown of lilac leaves. Along the bottom half, in a row, six small things, each as tall as the bottom half: a round bush with small peach flowers; a clump of tall reeds and grasses; two round mossy boulders side by side; a low patch of wildflowers in mint, lilac and peach; a low clump of curling ferns; a round stone tub of flowers. No fruit, no holes, no nests, no doors, no faces and no marks on any of them. Spread out and not touching. No shadows on the background. No text, letters or numbers.
```

### Step 11. Evening: the Landing Field (one picture, about 2 minutes)

**Attach:** its daytime picture (`CT1_new_chat`).  **Save as:** `KD2-evening.png`.
*Why this way:* an evening copy attaches its own daytime picture. [Source: prompt book]

<!-- step 11; book: chronosia; codes: KD2e -->
```
Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, but at early evening, after sunset: the same striped sky, deeper and dusky; warm lamplight glowing in every window and lamp; soft long shadows. Change nothing else. No text, letters or numbers.
```

### Step 12. Evening: Tower Square (one picture, about 2 minutes)

**Attach:** its daytime picture (`KB2`).  **Save as:** `KB2-evening.png`.
*Why this way:* if you skipped KB2r, its daytime picture is `CT2_new_chat`, which you keep as KB2. [Source: prompt book]

<!-- step 12; book: chronosia; codes: KB2e -->
```
Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, but at early evening, after sunset: the same striped sky, deeper and dusky; warm lamplight glowing in every window and lamp; soft long shadows. Change nothing else. No text, letters or numbers.
```

### Step 13. Evening: the Hollow Tree (one picture, about 2 minutes)

**Attach:** its daytime picture (`KB1`).  **Save as:** `KB1-evening.png`.
*Why this way:* after KB1 is saved. [Source: prompt book]

<!-- step 13; book: chronosia; codes: KB1e -->
```
Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, but at early evening, after sunset: the same striped sky, deeper and dusky; warm lamplight glowing in every window and lamp; soft long shadows. Change nothing else. No text, letters or numbers.
```

### Step 14. Evening: the Council Hall (one picture, about 2 minutes)

**Attach:** its daytime picture (`KB4`).  **Save as:** `KB4-evening.png`.
*Why this way:* after KB4 is saved. [Source: prompt book]

<!-- step 14; book: chronosia; codes: KB4e -->
```
Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, but at early evening, after sunset: the same striped sky, deeper and dusky; warm lamplight glowing in every window and lamp; soft long shadows. Change nothing else. No text, letters or numbers.
```

### Step 15. Evening: Tick Lane (one picture, about 2 minutes)

**Attach:** its daytime picture (`KN2`).  **Save as:** `KN2-evening.png`.
*Why this way:* after KN2 is saved. [Source: prompt book]

<!-- step 15; book: chronosia; codes: KN2e -->
```
Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, but at early evening, after sunset: the same striped sky, deeper and dusky; warm lamplight glowing in every window and lamp; soft long shadows. Change nothing else. No text, letters or numbers.
```

### Step 16. Evening: the tower-top view (one picture, about 2 minutes)

**Attach:** its daytime picture (`KP8`).  **Save as:** `KP8-evening.png`.
*Why this way:* after KP8 is saved. [Source: prompt book]

<!-- step 16; book: chronosia; codes: KP8e -->
```
Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, but at early evening, after sunset: the same striped sky, deeper and dusky; warm lamplight glowing in every window and lamp; soft long shadows. Change nothing else. No text, letters or numbers.
```

## 4. The props, checked for gaps

I went through every moving or living thing in the life table (`GMQ_Chronosia_Painted_v1_2026-11-29.md`, section 9) and every thing a child takes, uses or gives in the story (`GMQ_Chronosia_Story_v1_2026-11-23.md`, sections 2c and 2d). Each needs a cut-out on magenta, so the game can move it, hand it over or change it.

**Chronosia: things that move or live**

| Thing | Cut-out | Where the game uses it |
|---|---|---|
| A bird (sometimes flying backwards) | KX3 (wings up, wings down) | the sky of every screen |
| Striped clouds | KX3 | the sky of every screen |
| Leaves that fall upwards | KX3 | under the side trees |
| A pendulum | **none: gap** → KX7 | the wall clock above the Landing Field door; the great clock in Tower Square |
| The far Temporal Tortoise | KX1 (side views, drawn small) | the far hills |
| Time wisps | none needed: the game draws them [Built] | the walking ground |
| Fish that jump | KX3 | the Rapids (KN1) |
| The tortoise, her eggs, the hatchlings | KX1 | Tortoise Grove (KP4) |
| The Clockwork Cougar | KX2 | Cougar Rock, then the portal by night |
| The cat and the digger | KX4 | Tick Lane; the burrow |
| The Keeper, the Watcher, the Council, the runners, the climber, the family, the baker, the children | KQ1 to KQ4 | the tower, the Quake Station, the Council Hall, Mountain Foot, the Hollow Tree, Tick Lane |

**Chronosia: things to take, use or give**

| Thing | Cut-out | Where the game uses it |
|---|---|---|
| Warm stones | KX5 | Cougar Rock → the tortoise's nest |
| The bottle and the Clockmaker's note | KX5 | the slow pond → the bag |
| The boat and the tin box | KX6, KX5 | the river; Tin Box Bank (KC3) |
| The guard key | KX5 (the gear-shaped key) | the tin box → the cougar |
| The broken lantern, then mended | KX5 (both) | the cave mouth → Nomad Hollow → the cave |
| The glow stone | KX5 | inside the lantern |
| The Long Spring | KX5 (the coiled spring) | the workbench → the ship |
| Sara's old map | KX6 | Sara → the bag |
| TimeTweak fruit | KX5 | the tree by the White Arch → the bag |
| The baker's loaf | KX5; KQ4 holds one | Tick Lane → the Hollow Tree |
| **The hook** that catches the boat (Task 16) | **none: gap** → KX7 (coiled, and thrown) | the Ring of Stones (KD4) |
| **Sara's time capsule** | **none: gap** → KX7 | the mountain top → Sara, at the Council Hall |

**Left out, and why:** soft sand comes from Xylophora, so it belongs to that planet's pictures. The Engine Core is the ship's part, drawn with the ship. Things that stay where they are (the sundial, the count stone, the boards, the eight small clocks, the gear door) are painted blank in their screen, and the game draws what a child reads on them.

**Chronosia plants and rocks: KX8** [Proposal, 30 November; changed from "no sheet" on 29 November]. Marc asked for screens that do not all look the same, with "different styles of trees" that "you could move around" [Source: Marc, 29 November]. Measured on 30 November: 14 of the 17 outdoor screens made so far carry the same side trees as CT1. KX8 gives the game six trees and six small things (bushes, reeds, boulders, flowers, ferns, a flower tub) to stand at each screen's sides and front corners, a different set on each screen, some swaying. Nothing on it may look like a thing to tap (no fruit, holes, nests, doors or faces). The plan: `GMQ_Chronosia_Painted_v1_2026-11-29.md`, its note of 30 November.

**KX7, the new sheet** [Proposal]. Its words are the book's sheet style, word for word, with only the list of things new. It is in step 9. *Check:* the same rope in both; no words or numbers on the capsule.

**KX8, the second new sheet** [Proposal]. The same sheet words, with only the list new. It is in step 10. *Check:* six trees along the top, six small things along the bottom; every piece whole, upright, on a flat base, not touching; no fruit, holes, nests, doors or faces. *If Gemini crowds the twelve,* make it twice: the six trees alone, then the six small things alone.

## 5. The whole plan in one table

| Step | Codes | Chat | Attach | Minutes | Running total | From |
|---|---|---|---|---|---|---|
| 1 | KD3r | new | `CT3_new_chat` | 2 | 2 | [Source: prompt book, sitting 1] |
| 2 | KB2r | new | `CT2_new_chat` | 2 | 4 | [Source: prompt book; the skip is my Proposal] |
| 3 | KA2, KB4, KB1, KB3, KN2 | new | the Docking Bay and `CT1_new_chat` | 10 | 14 | [Proposal: the grouping] |
| 4 | KP1, KP2, KP3, KP5, KP6, KP7 | new | the Docking Bay | 12 | 26 | [Proposal: the grouping] |
| 5 | KQ1, KQ2, KQ3, KQ4 | new | the Docking Bay and `CT1_new_chat` | 8 | 34 | [Proposal: the grouping] |
| 6 | KA1, KA3, KA4, KN3, KP4, KP8 | new | the Docking Bay and `CT1_new_chat` | 12 | 46 | [Proposal: the grouping] |
| 7 | KC1, KC2, KC3, KC4, KN1, KD1, KD4 | new | the Docking Bay and `CT1_new_chat` | 14 | 60 | [Proposal: the grouping] |
| 8 | KX1, KX2, KX3, KX4, KX5, KX6 | new | the Docking Bay and `CT1_new_chat` | 12 | 72 | [Proposal: the grouping] |
| 9 | KX7 | new | the Docking Bay and `CT1_new_chat` | 2 | 74 | [Proposal: new sheet] |
| 10 | KX8 | new | the Docking Bay and `CT1_new_chat` | 2 | 76 | [Proposal: new sheet, 30 November] |
| 11 | KD2e | new | its daytime picture (`CT1_new_chat`) | 2 | 78 | [Source: prompt book] |
| 12 | KB2e | new | its daytime picture (`KB2`) | 2 | 80 | [Source: prompt book] |
| 13 | KB1e | new | its daytime picture (`KB1`) | 2 | 82 | [Source: prompt book] |
| 14 | KB4e | new | its daytime picture (`KB4`) | 2 | 84 | [Source: prompt book] |
| 15 | KN2e | new | its daytime picture (`KN2`) | 2 | 86 | [Source: prompt book] |
| 16 | KP8e | new | its daytime picture (`KP8`) | 2 | 88 | [Source: prompt book] |
| **All** | **44 pictures** in 16 messages | | | | **88 minutes** | |

Without the optional KB2r and the proposed KX7 and KX8: 41 pictures, about 82 minutes. The minutes are my estimate: about 1 for Gemini a picture [Source: your tests], and about 1 to look and save [Proposal]. A batch may be quicker, since you wait once.

## 6. What could prove this wrong

- **Gemini may join a batch into one picture,** or draw fewer than asked. Watch the first batch (step 3). If it does, go down to 4 a batch, or one at a time.
- **Gemini may drift within a long batch:** the seventh picture less like the Docking Bay than the first. Compare the last with the first of the river batch (step 7).
- **The two attachments may not stay with every picture in a batch.** If the later pictures lose the outlines, attach again and ask for the rest.
- **If you made any of these already,** skip them.
