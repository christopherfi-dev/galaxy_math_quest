# Gemini in batches: every picture still to make

**Date:** 29 November 2026. **From:** the painted rooms thread. **For:** Marc, to run in Google Gemini.
**Made by** `checks/rooms_gemini_batches.py`. It copies every box word for word from the two prompt books (`GMQ_Chronosia_Prompts_v1_2026-11-29.md` and `GMQ_Stardust_Prompts_v1_2026-11-28.md`). `checks/rooms_gemini_batches_test.py` proves it: it reads this file and both books and finds every box in its book. The two books stay the place for what each picture is for. This file only says how to send them.

---

## Marc's calls (each with my pick; none is decided)

1. **The Tower Square redo (KB2r).** CT2 already works. *My pick: skip it.* Running it costs 2 minutes, and its evening copy then waits for it.
2. **More evening copies.** Today: six (the Landing Field, Tower Square, the Hollow Tree, the Council Hall, Tick Lane and the tower-top view). The other screens get the game's dusk tint. Every screen would add 13 pictures (about 26 minutes), one at a time. *My pick: keep six.* The tint is enough for screens a child walks through; the six are where the evening is the story.
3. **A new small sheet, KX7** (a rope with a hook, Sara's time capsule, a pendulum). Section 5 says why: the game uses all three, and no sheet has them. *My pick: make it* (one picture, 2 minutes).
4. **Batch size.** *My pick: at most 7 pictures a message.* Your Stardust batch 1 was 7, and all 7 were kept. If Gemini starts to join pictures or drift, go down to 4.
5. **What Chronosians look like** (KQ1 to KQ4 carry it: "friendly grown-ups of many shapes and skin colours, some with one eye and some with three ..."). It is my [Proposal]. *My pick: as written.* Change it before the people batch if you want another look.
6. **The Supply Chief stays** (Stardust decision 3). If she goes, skip C4b, and C7 shows three crew. *My pick: as the book has it.*
7. **The crew's photo (C7) attaches C4 as well as picture 5.** *My pick: yes,* so the Chief in the photo is the same woman. The book says picture 5 only.

## 0. How a batch works

- **One Gemini message asks for several pictures.** Copy one grey box, attach what it says, and send. Gemini makes the pictures one after another.
- **The attachments go with every picture in the message.** So a batch holds only pictures that need the same attachments.
- **Download each picture on its own,** with the download button on that picture. That keeps it full size (2730 × 1536). "Download all" makes them smaller (1344 × 756) [Source: found by the main thread, 28 November; prompt book 6c].
- **Name each picture by its code,** for example `KA2.png`, `KB1-evening.png`, `CV3.png`. In a batch, Gemini writes the code above each picture.
- **Zip them yourself,** and put the zip in your Drive folder **"Galaxy Math Quest / Gemini images"**.
- **Two chats, never mixed:**
  - **Chronosia: the NEW chat,** where you made CT1, CT2 and CT3.
  - **Stardust: the OLD chat,** where you made the Docking Bay and batches 1 and 2.
- **If one picture in a batch fails,** redo only that code, alone, with the same attachments. Find its own box in its prompt book (search for the code), or copy its "Picture k" part from the batch box. Do not redo the whole batch.
- **If Gemini makes fewer pictures than asked,** or puts two in one, write: "Now make pictures 4 to 6, each on its own." (with the numbers it missed).

## 1. The batch rules

- **Nothing in a batch depends on another picture in the same batch.** Each picture needs only the attached pictures.
- **An evening copy waits for its daytime picture.** It attaches that picture, so it can only be made once the daytime one is saved and checked.
- **Redos and lit copies go one at a time.** Each attaches only the picture being changed, and each needs a different one. Gemini could be given several attachments with "picture 1 goes with box 1", but if it mixes them up it redraws the wrong room, and that is hard to see at a glance. One at a time costs only the pasting. *I chose one at a time for that reason* [Proposal].
- **At most 7 pictures a batch** [Source: your batch 1 of 7, all kept]. Most batches here are 4 to 7.
- **Magenta sheets and scenes are in different batches,** even when they attach the same pictures, so a sheet does not pick up a sky, or a scene a magenta floor [Proposal].
- **Each grey box is complete.** A batch box starts with one short request (my [Proposal]); after it, each picture's words are exactly its box in the prompt book.

## 2. The order

1. **KD3 first:** the Cave Mouth redo. It is holding up the test page (Cave Mouth joins east of the Landing Field). KB2 next only if you choose to run it (call 1).
2. **Then the rest of Chronosia,** in the new chat: the main road first, then the inside places and the people, then the rest of the valley, then the creatures and things. **The evening copies last,** each after its daytime picture.
3. **Then Stardust,** in the old chat: the cadets first (the children choose one), then the 9 redos of batch 2 (book 6d), then the 14 pictures still missing.
4. **Recount:** Chronosia 42 pictures (the book's 42; 41 without KB2r) plus KX7 if you agree. Stardust 23: the 9 redos (R05 dark and lit, R13 dark and lit, R08 lit, R01, R02 and R14 lit with doors open, C4b) and the 14 missing (CV1 to CV8, C3b, C5, C6, C7, D3x, R15x). The book's own count says the same (6d: "23 pictures"). Checked against the batch 2 notes: nothing on that list has come since [Source: `INFO_FROM_MARC.md`, batch 2 entry].

## 3. Chronosia (the new chat)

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
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a narrow lane of small, cosy stone houses on both sides, with round windows and coloured doors. Over every door hangs a small round clock with a blank face and no hands. A few faces of children are pressed to the windows, looking out. In one sunny patch of the lane, a washing line with a few dripping clothes. A small bakery with a wide window at the back. Ways out: a path runs off the RIGHT edge of the picture, about three quarters of the way down (towards the hollow tree); a path runs back into the distance through a gap at the back; a path runs down off the BOTTOM edge of the picture, in the middle.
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
In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank. The place: a grassy cliff edge high above a wide valley. Far away below and beyond, ONE other valley lies under its own single stripe of sky, a different colour, with tiny houses. A low wooden rail runs along the cliff edge at the back. One windswept tree on the right. Ways out: a path runs off the LEFT edge of the picture, about three quarters of the way down; a path runs down off the BOTTOM edge of the picture, in the middle. Show only one far valley, not many.

Picture 5 of 6 (KP4):
Draw a hidden glade on Planet Chronosia in soft afternoon light, seen like a stage: tall trees all round, a very old tree on the left, and a still, dark pond on the right, so still it looks like glass. Soft grass in the middle. A gap between the trees at the front left is the way out. Same hand-drawn cartoon style as the attached pictures. The sky, if it shows, is in clear stripes. Wide 16:9. No people, no animals. No text, letters or numbers.

Picture 6 of 6 (KP8):
Draw the view from the top of the Clock Tower on Planet Chronosia, looking out over a wide land at sunset: in the near middle, our valley with a river, a bridge, a little hall with pillars and green woods; beyond it, eight valleys spread out to the far hills, each under its own stripe of the sky, each stripe a different colour. A stone parapet runs along the bottom of the picture. Same hand-drawn cartoon style as the attached pictures. Wide 16:9. No people. No text, letters or numbers.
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
*Why this way:* not in the book yet (section 5). [Proposal: new sheet]

<!-- step 9; book: chronosia; codes: KX7 -->
```
In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, draw these things separately: a coil of rope with a small iron hook tied to one end; the same rope thrown out straight, with the hook flying at its end; a small, old, round metal time capsule with a tight lid and a carrying handle, a little dented; a brass pendulum, a long thin rod with a round shiny weight at the bottom, hanging straight. Spread out and not touching. No shadows on the background. No text, letters or numbers.
```

### Step 10. Evening: the Landing Field (one picture, about 2 minutes)

**Attach:** its daytime picture (`CT1_new_chat`).  **Save as:** `KD2-evening.png`.
*Why this way:* an evening copy attaches its own daytime picture. [Source: prompt book]

<!-- step 10; book: chronosia; codes: KD2e -->
```
Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, but at early evening, after sunset: the same striped sky, deeper and dusky; warm lamplight glowing in every window and lamp; soft long shadows. Change nothing else. No text, letters or numbers.
```

### Step 11. Evening: Tower Square (one picture, about 2 minutes)

**Attach:** its daytime picture (`KB2`).  **Save as:** `KB2-evening.png`.
*Why this way:* if you skipped KB2r, its daytime picture is `CT2_new_chat`, which you keep as KB2. [Source: prompt book]

<!-- step 11; book: chronosia; codes: KB2e -->
```
Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, but at early evening, after sunset: the same striped sky, deeper and dusky; warm lamplight glowing in every window and lamp; soft long shadows. Change nothing else. No text, letters or numbers.
```

### Step 12. Evening: the Hollow Tree (one picture, about 2 minutes)

**Attach:** its daytime picture (`KB1`).  **Save as:** `KB1-evening.png`.
*Why this way:* after KB1 is saved. [Source: prompt book]

<!-- step 12; book: chronosia; codes: KB1e -->
```
Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, but at early evening, after sunset: the same striped sky, deeper and dusky; warm lamplight glowing in every window and lamp; soft long shadows. Change nothing else. No text, letters or numbers.
```

### Step 13. Evening: the Council Hall (one picture, about 2 minutes)

**Attach:** its daytime picture (`KB4`).  **Save as:** `KB4-evening.png`.
*Why this way:* after KB4 is saved. [Source: prompt book]

<!-- step 13; book: chronosia; codes: KB4e -->
```
Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, but at early evening, after sunset: the same striped sky, deeper and dusky; warm lamplight glowing in every window and lamp; soft long shadows. Change nothing else. No text, letters or numbers.
```

### Step 14. Evening: Tick Lane (one picture, about 2 minutes)

**Attach:** its daytime picture (`KN2`).  **Save as:** `KN2-evening.png`.
*Why this way:* after KN2 is saved. [Source: prompt book]

<!-- step 14; book: chronosia; codes: KN2e -->
```
Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, but at early evening, after sunset: the same striped sky, deeper and dusky; warm lamplight glowing in every window and lamp; soft long shadows. Change nothing else. No text, letters or numbers.
```

### Step 15. Evening: the tower-top view (one picture, about 2 minutes)

**Attach:** its daytime picture (`KP8`).  **Save as:** `KP8-evening.png`.
*Why this way:* after KP8 is saved. [Source: prompt book]

<!-- step 15; book: chronosia; codes: KP8e -->
```
Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, but at early evening, after sunset: the same striped sky, deeper and dusky; warm lamplight glowing in every window and lamp; soft long shadows. Change nothing else. No text, letters or numbers.
```

## 4. Stardust (the old chat)

**Each step says what to attach.** The Lit line is the book's (section 4), word for word.

### Step 16. Cadets 1 to 4 from four sides (a batch of 4, about 8 minutes)

**Attach:** `C1` (your row of eight cadets).  **Save as:** `CV1.png`, `CV2.png`, `CV3.png`, `CV4.png`.
*Why this way:* the same attachment (C1); the children choose a cadet first. [Source: book, sitting 1; the split is my Proposal]

<!-- step 16; book: stardust; codes: CV1 CV2 CV3 CV4 -->
```
Please make 4 separate pictures, one after another, in this order. Each one is its own picture: never put two in one picture. Use the attached pictures for every one of them. Above each picture, in the chat and not in the picture, write its code.

Picture 1 of 4 (CV1):
Now draw cadet number 1 from that row (counting from the left) four times, on the same plain, flat, bright magenta background, spread out and not touching: from the front, from the back, from the left side, and from the right side. Exactly the same child and suit each time, the same height, with the feet on the same line. The helmet's orange stripes show from behind too. No shadows on the background. No text, letters or numbers.

Picture 2 of 4 (CV2):
Now draw cadet number 2 from that row (counting from the left) four times, on the same plain, flat, bright magenta background, spread out and not touching: from the front, from the back, from the left side, and from the right side. Exactly the same child and suit each time, the same height, with the feet on the same line. The helmet's orange stripes show from behind too. No shadows on the background. No text, letters or numbers.

Picture 3 of 4 (CV3):
Now draw cadet number 3 from that row (counting from the left) four times, on the same plain, flat, bright magenta background, spread out and not touching: from the front, from the back, from the left side, and from the right side. Exactly the same child and suit each time, the same height, with the feet on the same line. The helmet's orange stripes show from behind too. No shadows on the background. No text, letters or numbers.

Picture 4 of 4 (CV4):
Now draw cadet number 4 from that row (counting from the left) four times, on the same plain, flat, bright magenta background, spread out and not touching: from the front, from the back, from the left side, and from the right side. Exactly the same child and suit each time, the same height, with the feet on the same line. The helmet's orange stripes show from behind too. No shadows on the background. No text, letters or numbers.
```

*In this batch:* CV1 cadet 1 from four sides; CV2 cadet 2 from four sides; CV3 cadet 3 from four sides; CV4 cadet 4 from four sides.

### Step 17. Cadets 5 to 8 from four sides (a batch of 4, about 8 minutes)

**Attach:** `C1` (your row of eight cadets).  **Save as:** `CV5.png`, `CV6.png`, `CV7.png`, `CV8.png`.
*Why this way:* the same. [Source: book, sitting 1; the split is my Proposal]

<!-- step 17; book: stardust; codes: CV5 CV6 CV7 CV8 -->
```
Please make 4 separate pictures, one after another, in this order. Each one is its own picture: never put two in one picture. Use the attached pictures for every one of them. Above each picture, in the chat and not in the picture, write its code.

Picture 1 of 4 (CV5):
Now draw cadet number 5 from that row (counting from the left) four times, on the same plain, flat, bright magenta background, spread out and not touching: from the front, from the back, from the left side, and from the right side. Exactly the same child and suit each time, the same height, with the feet on the same line. The helmet's orange stripes show from behind too. No shadows on the background. No text, letters or numbers.

Picture 2 of 4 (CV6):
Now draw cadet number 6 from that row (counting from the left) four times, on the same plain, flat, bright magenta background, spread out and not touching: from the front, from the back, from the left side, and from the right side. Exactly the same child and suit each time, the same height, with the feet on the same line. The helmet's orange stripes show from behind too. No shadows on the background. No text, letters or numbers.

Picture 3 of 4 (CV7):
Now draw cadet number 7 from that row (counting from the left) four times, on the same plain, flat, bright magenta background, spread out and not touching: from the front, from the back, from the left side, and from the right side. Exactly the same child and suit each time, the same height, with the feet on the same line. The helmet's orange stripes show from behind too. No shadows on the background. No text, letters or numbers.

Picture 4 of 4 (CV8):
Now draw cadet number 8 from that row (counting from the left) four times, on the same plain, flat, bright magenta background, spread out and not touching: from the front, from the back, from the left side, and from the right side. Exactly the same child and suit each time, the same height, with the feet on the same line. The helmet's orange stripes show from behind too. No shadows on the background. No text, letters or numbers.
```

*In this batch:* CV5 cadet 5 from four sides; CV6 cadet 6 from four sides; CV7 cadet 7 from four sides; CV8 cadet 8 from four sides.

### Step 18. Redo: the Greenhouse, dark (one picture, about 2 minutes)

**Attach:** `R05-dark` only.  **Save as:** `R05-dark.png` (it replaces the old one).
*Why this way:* a redo goes alone. [Source: book, 6d no. 1]

<!-- step 18; book: stardust; codes: R05r -->
```
Try again. Keep everything exactly the same, but the three plant beds hold only dark soil, with no plants at all, and take away the flower pots and the hose on the floor. Change nothing else. No text, letters or numbers.
```

### Step 19. The Greenhouse, lit (one picture, about 2 minutes)

**Attach:** nothing (it redraws the picture just made).  **Save as:** `R05-lit.png` (it replaces the old one).
*Why this way:* straight after its dark redo. [Source: book, 6d no. 2]

<!-- step 19; book: stardust; codes: R05l -->
```
Now draw exactly the same room again, from exactly the same camera, with everything in exactly the same place, but with the power back on: bright white light strips on the ceiling, the wall lamps white, soft cyan light lines along the walls, door panels glowing green, screens glowing softly but still blank. Change nothing else. No text, letters or numbers.
```

### Step 20. Redo: the Sick Bay, dark (one picture, about 2 minutes)

**Attach:** `R13-dark` only.  **Save as:** `R13-dark.png` (it replaces the old one).
*Why this way:* a redo goes alone. [Source: book, 6d no. 3]

<!-- step 20; book: stardust; codes: R13r -->
```
Try again. Keep everything exactly the same, but the open wall cupboard has empty shelves: no first-aid box, no bottles, nothing inside. Change nothing else. No text, letters or numbers.
```

### Step 21. The Sick Bay, lit (one picture, about 2 minutes)

**Attach:** nothing (it redraws the picture just made).  **Save as:** `R13-lit.png` (it replaces the old one).
*Why this way:* straight after its dark redo. [Source: book, 6d no. 4]

<!-- step 21; book: stardust; codes: R13l -->
```
Now draw exactly the same room again, from exactly the same camera, with everything in exactly the same place, but with the power back on: bright white light strips on the ceiling, the wall lamps white, soft cyan light lines along the walls, door panels glowing green, screens glowing softly but still blank. Change nothing else. No text, letters or numbers.
```

### Step 22. The Engine Room, lit (one picture, about 2 minutes)

**Attach:** `R08-dark` only.  **Save as:** `R08-lit.png` (it replaces the old one).
*Why this way:* attaches its own dark picture. [Source: book, 6d no. 5]

<!-- step 22; book: stardust; codes: R08l -->
```
Now draw exactly the same room again, from exactly the same camera, with everything in exactly the same place, but with the power back on: bright white light strips on the ceiling, the wall lamps white, soft cyan light lines along the walls, door panels glowing green, screens glowing softly but still blank. Change nothing else. No text, letters or numbers.
```

### Step 23. The Observatory, lit, door open (one picture, about 2 minutes)

**Attach:** `R01-lit` only.  **Save as:** `R01-lit.png` (it replaces the old one).
*Why this way:* a redo goes alone. [Source: book, 6d no. 6]

<!-- step 23; book: stardust; codes: R01l -->
```
Try again. Keep everything exactly the same, but the striped door in the right wall now stands wide open, showing a dim room with radio equipment beyond. Change nothing else. No text, letters or numbers.
```

### Step 24. The Listening Room, lit, door open (one picture, about 2 minutes)

**Attach:** `R02-lit` only.  **Save as:** `R02-lit.png` (it replaces the old one).
*Why this way:* a redo goes alone. [Source: book, 6d no. 7]

<!-- step 24; book: stardust; codes: R02l -->
```
Try again. Keep everything exactly the same, but the striped door in the left wall now stands wide open, showing a dim round room under a glass dome of stars beyond. Change nothing else. No text, letters or numbers.
```

### Step 25. Food Storage, lit, door open (one picture, about 2 minutes)

**Attach:** `R14-lit` only.  **Save as:** `R14-lit.png` (it replaces the old one).
*Why this way:* a redo goes alone. [Source: book, 6d no. 8]

<!-- step 25; book: stardust; codes: R14l -->
```
Try again. Keep everything exactly the same, but the striped cargo door in the right wall now stands wide open, showing a dim docking bay beyond. Change nothing else. No text, letters or numbers.
```

### Step 26. The Supply Chief with her stick (one picture, about 2 minutes)

**Attach:** `C4` only.  **Save as:** `C4b.png`.
*Why this way:* attaches C4 only. [Source: book, 6d no. 9]

<!-- step 26; book: stardust; codes: C4b -->
```
Draw this same woman again, on the same plain, flat, bright magenta background, four times, spread out and not touching: from the front, from the back, from the left side and from the right side, each time leaning on a wooden walking stick, with a white bandage round her left ankle above the boot. No clipboard. The same size as before. No shadows on the background. No text, letters or numbers.
```

### Step 27. Things on magenta (a batch of 3, about 6 minutes)

**Attach:** picture 5 (your sheet of things on magenta).  **Save as:** `C3b.png`, `C5.png`, `C6.png`.
*Why this way:* the same attachment (picture 5). [Source: book, sitting 3; the grouping is my Proposal]

<!-- step 27; book: stardust; codes: C3b C5 C6 -->
```
Please make 3 separate pictures, one after another, in this order. Each one is its own picture: never put two in one picture. Use the attached pictures for every one of them. Above each picture, in the chat and not in the picture, write its code.

Picture 1 of 3 (C3b):
In the same drawing style, on the same plain, flat, bright magenta background, draw these five things separately, spread out and not touching: a white first-aid box with a green cross; a small round tin of cocoa with a plain brown label; a folded paper map; a wooden walking stick; a small notebook with a plain cover. No shadows on the background. No text, letters or numbers.

Picture 2 of 3 (C5):
In the same drawing style, on the same plain, flat, bright magenta background, draw seven plants, each cut off flat at the soil line as if growing out of a bed, spread out and not touching: three different plants that are dry, brown and drooping; the same three plants again, healthy, green and standing up; and one tiny green sprout. No pots. No shadows on the background. No text, letters or numbers.

Picture 3 of 3 (C6):
In the same drawing style, on the same plain, flat, bright magenta background, draw these four things separately, spread out and not touching: a round shiny metal station badge with a star on it; a yellow sticky note, blank; a folded sheet of paper, blank; a long strip of old printer paper, blank. No shadows on the background. No text, letters or numbers.
```

*In this batch:* C3b the things still missing; C5 plants for the Greenhouse; C6 small finds.

### Step 28. The crew's photo (one picture, about 2 minutes)

**Attach:** picture 5 and `C4` [Proposal: the book says picture 5; `C4` too, so the Chief in the photo matches].  **Save as:** `C7.png`.
*Why this way:* its own attachments (picture 5 and C4). [Source: book; adding C4 is my Proposal]

<!-- step 28; book: stardust; codes: C7 -->
```
In the same drawing style, on a plain, flat, bright magenta background, draw a cheerful group photo of the station's four crew, standing close together, smiling, seen from the front, from the knees up: the Supply Chief from before (if you made her), a commander, a pilot and a radio listener, grown-ups of different ages and skin colours, all in blue station jumpsuits. No frame. No text, letters or numbers.
```

### Step 29. The Docking Bay, cargo door open (one picture, about 2 minutes)

**Attach:** your **lit** Docking Bay (picture 3) only.  **Save as:** `D3x.png`.
*Why this way:* attaches the lit Docking Bay. [Source: book, sitting 2]

<!-- step 29; book: stardust; codes: D3x -->
```
Draw exactly this picture again, from exactly the same camera, with everything in exactly the same place, but the heavy striped cargo door in the left wall now stands open, showing a dim store room beyond with metal shelves. Change nothing else. No text, letters or numbers.
```

### Step 30. The Hangar, space doors open (one picture, about 2 minutes)

**Attach:** `R15-lit` only.  **Save as:** `R15x.png`.
*Why this way:* attaches the lit Hangar. [Source: book, sitting 2]

<!-- step 30; book: stardust; codes: R15x -->
```
Now draw exactly the same lit Hangar again, from exactly the same camera, with everything in the same place, but the giant space doors in the right wall slide open, showing black space full of stars. Change nothing else. No text, letters or numbers.
```

## 5. The props, checked for gaps

I went through every moving or living thing in the life table (`GMQ_Chronosia_Painted_v1_2026-11-29.md`, section 9) and every thing a child takes, uses or gives in both stories (`GMQ_Chronosia_Story_v1_2026-11-23.md`, section 2d; `GMQ_Stardust_Story_v1_2026-11-28.md`, section 3b). Each needs a cut-out on magenta, so the game can move it, hand it over or change it.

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

**Stardust: things to take, use or give** (all have a cut-out)

| Thing | Cut-out | Where |
|---|---|---|
| The first-aid kit | C3b | Sick Bay → the Chief |
| The watering can | C3 (made) | Greenhouse → Water Room → Greenhouse |
| The key card | your sheet of things (made) | Entry Hall → the locker |
| The cocoa tin | C3b | Galley → the Chief |
| The spare battery | your sheet of things (made) | Power Room → the robot |
| The apple seeds | C3, the seed packet (made) | Food Storage → the Greenhouse |
| The station plan | C3b, the folded map | Power Room → the map |
| The walking stick | C3b; C4b holds it | the locker → the Chief |
| The plants, dry and well, and the sprout | C5 | the Greenhouse beds |
| The badge, the sticky note, the sheets of paper | C6 | the secrets |
| The robot, the Chief | C2 (made), C4 (made), C4b | the Fuel Store, the Observatory, and walking with the child |
| The crew's three cards | none: the card thread draws the cards | the card table |

**Chronosia plants and rocks:** *no sheet proposed* [Proposal]. KX3 has only leaves. Nothing in the game places a plant or a rock by itself today: the trees, bushes and rocks are painted into each screen, and the Rapids' stones are painted too (found by exploring, the story's rule). A sheet would be needed only if the game later stands the cadet *behind* a bush or a rock, for depth. That is not built.

**KX7, the new sheet** [Proposal]. Its words are the book's sheet style, word for word, with only the list of things new. It is in step 9. *Check:* the same rope in both; no words or numbers on the capsule.

## 6. The whole plan in one table

| Step | Codes | Chat | Attach | Minutes | Running total | From |
|---|---|---|---|---|---|---|
| 1 | KD3r | Chronosia new | `CT3_new_chat` | 2 | 2 | [Source: prompt book, sitting 1] |
| 2 | KB2r | Chronosia new | `CT2_new_chat` | 2 | 4 | [Source: prompt book; the skip is my Proposal] |
| 3 | KA2, KB4, KB1, KB3, KN2 | Chronosia new | the Docking Bay and `CT1_new_chat` | 10 | 14 | [Proposal: the grouping] |
| 4 | KP1, KP2, KP3, KP5, KP6, KP7 | Chronosia new | the Docking Bay | 12 | 26 | [Proposal: the grouping] |
| 5 | KQ1, KQ2, KQ3, KQ4 | Chronosia new | the Docking Bay and `CT1_new_chat` | 8 | 34 | [Proposal: the grouping] |
| 6 | KA1, KA3, KA4, KN3, KP4, KP8 | Chronosia new | the Docking Bay and `CT1_new_chat` | 12 | 46 | [Proposal: the grouping] |
| 7 | KC1, KC2, KC3, KC4, KN1, KD1, KD4 | Chronosia new | the Docking Bay and `CT1_new_chat` | 14 | 60 | [Proposal: the grouping] |
| 8 | KX1, KX2, KX3, KX4, KX5, KX6 | Chronosia new | the Docking Bay and `CT1_new_chat` | 12 | 72 | [Proposal: the grouping] |
| 9 | KX7 | Chronosia new | the Docking Bay and `CT1_new_chat` | 2 | 74 | [Proposal: new sheet] |
| 10 | KD2e | Chronosia new | its daytime picture (`CT1_new_chat`) | 2 | 76 | [Source: prompt book] |
| 11 | KB2e | Chronosia new | its daytime picture (`KB2`) | 2 | 78 | [Source: prompt book] |
| 12 | KB1e | Chronosia new | its daytime picture (`KB1`) | 2 | 80 | [Source: prompt book] |
| 13 | KB4e | Chronosia new | its daytime picture (`KB4`) | 2 | 82 | [Source: prompt book] |
| 14 | KN2e | Chronosia new | its daytime picture (`KN2`) | 2 | 84 | [Source: prompt book] |
| 15 | KP8e | Chronosia new | its daytime picture (`KP8`) | 2 | 86 | [Source: prompt book] |
| 16 | CV1, CV2, CV3, CV4 | Stardust old | `C1` (your row of eight cadets) | 8 | 94 | [Source: book, sitting 1; the split is my Proposal] |
| 17 | CV5, CV6, CV7, CV8 | Stardust old | `C1` (your row of eight cadets) | 8 | 102 | [Source: book, sitting 1; the split is my Proposal] |
| 18 | R05r | Stardust old | `R05-dark` only | 2 | 104 | [Source: book, 6d no. 1] |
| 19 | R05l | Stardust old | nothing (it redraws the picture just made) | 2 | 106 | [Source: book, 6d no. 2] |
| 20 | R13r | Stardust old | `R13-dark` only | 2 | 108 | [Source: book, 6d no. 3] |
| 21 | R13l | Stardust old | nothing (it redraws the picture just made) | 2 | 110 | [Source: book, 6d no. 4] |
| 22 | R08l | Stardust old | `R08-dark` only | 2 | 112 | [Source: book, 6d no. 5] |
| 23 | R01l | Stardust old | `R01-lit` only | 2 | 114 | [Source: book, 6d no. 6] |
| 24 | R02l | Stardust old | `R02-lit` only | 2 | 116 | [Source: book, 6d no. 7] |
| 25 | R14l | Stardust old | `R14-lit` only | 2 | 118 | [Source: book, 6d no. 8] |
| 26 | C4b | Stardust old | `C4` only | 2 | 120 | [Source: book, 6d no. 9] |
| 27 | C3b, C5, C6 | Stardust old | picture 5 (your sheet of things on magenta) | 6 | 126 | [Source: book, sitting 3; the grouping is my Proposal] |
| 28 | C7 | Stardust old | picture 5 and `C4` [Proposal: the book says picture 5; `C4` too, so the Chief in the photo matches] | 2 | 128 | [Source: book; adding C4 is my Proposal] |
| 29 | D3x | Stardust old | your **lit** Docking Bay (picture 3) only | 2 | 130 | [Source: book, sitting 2] |
| 30 | R15x | Stardust old | `R15-lit` only | 2 | 132 | [Source: book, sitting 2] |
| **All** | **66 pictures** in 30 messages | | | | **132 minutes** | |

Without the optional KB2r and the proposed KX7: 64 pictures, about 128 minutes. The minutes are my estimate: about 1 for Gemini a picture [Source: your tests], and about 1 to look and save [Proposal]. A batch may be quicker, since you wait once.

## 7. What could prove this wrong

- **Gemini may join a batch into one picture,** or draw fewer than asked. Watch the first batch (step 3). If it does, go down to 4 a batch, or one at a time.
- **Gemini may drift within a long batch:** the seventh picture less like the Docking Bay than the first. Compare the last with the first of the river batch (step 7).
- **The two attachments may not stay with every picture in a batch.** If the later pictures lose the outlines, attach again and ask for the rest.
- **My recount** rests on the batch 2 notes. If you made any of these since, skip them.
