# KIS Station · Three returns from Gemini

[Batch A](originals/KIS-Batch-A.zip) · [Batch B](originals/KIS-Batch-B.zip) · [Batch C](originals/KIS-Batch-C.zip) · [Original instructions](../2026-12-21-gemini-batches/README.md) · [File checks](manifest.tsv)

**Keep all three batches.** All 18 original JPEGs arrived. The 13 sheets contain 86 distinct object or pose regions. The other five pictures tell two linked stories. We can try 17 of the 18 in a prototype now. Request one targeted correction to C2. This is a review of stills and display sizes. The [playable development guest](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/) still uses temporary art. No game, save or dialogue has changed.

## The discovery worth protecting

![Three children and four mugs, the four adults, Jo on her first flight and the matching props](review/photos.jpg)

Count the children in the first picture, then the mugs. Someone was there without being in the picture. A child who looks under Bea’s mugs can work out whose cup has dots. Another can ask Jo who took the photograph. Let both routes work. Keep the original available after the timer goes off. On a second look the child can see that Bea finally got to fly.

- **B3** has Jo, Pip and Nia, three faces in the right order, and four separated blank cups. Add the star, stripe, moon and three dots in code, in that order. Keep the child’s own mug separate. Avoid a caption that gives away the photographer.
- **C4** gives Jo’s star mug, the empty chair, the plate and the pot room to be seen. The drawing on the back of **C5** connects the moon card to Jo even for someone who finds the card first.
- **C3** repeats the window, chairs and row of mugs. The empty seat is centred roughly 60–61% across and 70% down, about 7 percentage points left of the brief. Fit a seated version of the selected cadet there. Check all eight choices against Pip, Nia, the ledge and mug handles. No fifth person is present yet. Never show the empty base as the finished picture.
- In C3 Jo shuts her eyes while laughing. The pot stays above them. [Nia’s line](../../connected/crew.js) says it slipped over her eyes. Preserve the picture. A proposed line is **“Jo had her eyes shut! Good thing Bea was flying.”** This gives a child a reason to look at who holds the plate. If the pot gag takes priority, change only its position in C3. No dialogue decision has been applied.

[The existing picture panel](../../discoveries/story.js) caps the width at 165 px. At that width the cups are countable but each mug face has little space for a mark. Try a larger landscape view when the child examines a print. Check whether they can match the star and dots before adding more text.

![Same photographs at current 165 and proposed 320 CSS pixels](review/size.jpg)

## Objects, people and movement

[Objects](review/objects.jpg) · [Cadets](review/children.jpg) · [Adults](review/crew.jpg) · [Original references](review/bea.jpg) · [Lou’s sheets](review/lou.jpg)

| Sources | What worked and what to do next |
|---|---|
| A1 | The red gift ribbon and blue lunch cord are distinct. Use the closed packet or the open sandwich, then show the loose cord only while it remains. Keep the wrapped mug at breakfast, Kit’s lunch in Survey and the blue-lidded sample separate from the mustard. Leave drawing, water sample dots and item choices to the game. Check the camera’s small timer control in close-up. |
| A2 | The steel clip on the plastic card answers why the magnet can lift it. The magnet has an eyelet. The separate key has a cup cutout. Preserve holes when removing pink. At room size offer a closer look before asking a child to connect the key to the door. Keep the note away from the locker. |
| A3 | The two real helmets differ clearly. One chair can appear twice. The pan and steering plate carry into the photos. The tin gives Pip a believable thing to have misplaced. |
| A4, B4 | Kit’s pencil and Sam holding their tummy support their existing conversations. Lou resembles the copper-haired player. Keep the broad teal helmet stripe clear, especially when both stand together. Check in a room before moving to more walking poses. |
| A5, B5 | Jo’s cap and scarf, Pip’s overalls and Nia’s braid make three readable silhouettes. Pip’s turns are slightly angled. These are standing views. They supply no walk cycle. |
| A6 | Keep the earlier Bea front as the reference. The wiping and waving gestures work for conversations. Test the mug above the actual counter edge. |
| B6 | Sal’s collar and boots and Rae’s shield distinguish their jobs. Keep Rae at adult height next to the cadet and recognise her at the equipment choice. |
| C5 | The closed and open lockers measure about 410 × 661 and 411 × 661 px, with matching top and bottom. Use one fixed housing anchor. The actual keypad, code check, contents and box count stay in code. Ground the crate at its base and check it in the painted room before stacking. |

## One correction for Gemini

[Open the C2 ZIP in Google Drive](https://drive.google.com/file/d/1zqJpSoADt1R-vsNwdMJR5Q7mCa7EHPQu/view?usp=drivesdk) · [GitHub archive](KIS-C2-Lou.zip) · [Read the prompt](C2-retry.txt). Attach the two originals in `02-Attach` together and paste `01-Copy-into-Gemini.txt` once. Only C2 needs a new return. Keep the current sheet for comparison.

![Standing, one sock, then both boots. Each row reads from left to right.](review/boots.jpg)

The radio identifies Lou’s lost boot by a red lace. In **B1** and **C1** the sock stays on the anatomical right. B1 also shows the recovered boot on that same foot. In **C2** front 4 loses the lace, rear 2 shows it on both feet and rear 3 has no visible loop. Those are cells 4, 6 and 7 above. Match the mouth in front 1 to the other three to avoid a flash.

The Conductor and a separate visual reviewer agreed on these discrepancies. The reviewer also flagged the rear contact poses in C1. Compare rear column order 3, 2, 1, 4 with the supplied order at the current walking speed. Pin the supporting foot and watch the wrap from the last pose to the first. Direction and stride are still to be verified in motion. Lou only gets the boot after hearing the news and leaving the room. Reloading in the Dining Hall must leave Lou in one sock. The current route walks towards and away from the camera, so side walking sheets can wait.

## A question about the island

![The ambiguous green patch from above and three trunks on the shore](review/island.jpg)

**A7 and B2** preserve the bend and the visual change from a dark patch to three trees. Use the aerial image when the child can choose to ask about the hill or the water. Save the shore view for the later discovery. The clear water leaves the safety question open. Sal has tested one spot. [At 165 px with the earlier map](review/small.jpg).

## Extraction and verification

- [86 measured regions](bounds.tsv) use zero-based coordinates from the top left and exclusive right and bottom edges. The foot column is the lower edge of the region, a starting point for checking contact. The measurement is a colour-based estimate. A fixed equal grid would cut seven regions across four sheets. A1 slot 3 crosses by 31 px. B1, C1 and C2 slots 1 and 5 cross by up to 46 px. All 86 large regions are separate. Use their individual bounds and examine the pink edges, small loops, helmet openings and the trophy key against light and dark scenery.
- All ZIPs passed integrity checks. All 18 JPEGs decoded and had distinct SHA-256 values. The supplied ZIPs were compared byte for byte against the source attachments. No re-encoding of the return files. The comparison boards are browser screenshots of the originals at reduced display sizes or in detail windows.
- Run the checks below from this folder with Python, Pillow, NumPy, SciPy, Playwright and Chromium. The optional argument to the first script extracts unchanged images into a scratch folder. The prompt package contains byte-identical copies of B1 and C2.
- Next, try the photo sequence and the first Dining Hall visit privately. Check touch size, the picture marks, the player’s seat, Lou’s motion, and how the Bag behaves if the player leaves a clue behind. Keep an independent playtest separate from this independent still review. No iPad, child or playtest approval is claimed.

```sh
python3 -B inspect_batch.py | diff - manifest.tsv
python3 -B measure.py | diff - bounds.tsv
python3 -B boards.py
python3 -B make_kit.py
```

[Current story](../../connected/FIRST_DAY.md) · [Optional routes](../../discoveries/STORY_THREADS.md) · [Painted breakfast](../2026-12-21-painted-breakfast/README.md) · [Roadmap](../../ROADMAP.md) · [KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)
