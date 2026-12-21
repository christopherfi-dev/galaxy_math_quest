# KIS Gemini art desk 04 · One conversation

**Returns received.** [All three original ZIPs, 18 images, review and C2 prompt](../2026-12-21-gemini-returns/README.md). The guide below records the original requests.

21 December 2026 · [Mac kit](KIS-Gemini-Batches.zip) · [Attachment list and checks](kit/00-READ-ME.txt) · [A](kit/Messages/A.txt) · [B](kit/Messages/B.txt) · [C](kit/Messages/C.txt) · [Optional dock trial](kit/Messages/D.txt) · [Optional map trial](kit/Messages/E.txt)

**Marc’s direction.** Group many objects on one page. Ask for several independent pages in one message. Stay in one Gemini conversation and give later messages the earlier images they depend on. This replaces the instruction to start a fresh chat per object. The old packs remain historical records. The artist can go straight from A to B to C without waiting for the Conductor between groups.

Download the ZIP, open it in Finder and double-click `START.html` inside the extracted folder. Select all six pictures in `01-Attach`. Attach them in Gemini and paste message A once. Download each original separately and name it by code, keeping the actual extension. Leave the pink in place. Tick the ones worth keeping. The guide can copy a whole batch, only unfinished outputs or one self-contained retry. A delayed reference only affects its own descendants. Use the per-image list in [the guide](kit/00-READ-ME.txt) to move another branch ahead. Zip the original outputs for the usual Drive return folder. No automatic messages or uploads.

## What to ask for

| Message | Inputs | Outputs |
| --- | --- | --- |
| A | Bea, mug, second Dining Hall painting, front and back cadet references, island outline from the opening | A1–A3 hold 18 objects. A4–A6 hold 18 character views. A7 is the aerial photograph. |
| B | A3, A4, A5, A7, Bea, mug and the Rae colour reference | Lou’s two costumes, the shore, the old photo, side and work poses, and the proposed Sal and Rae designs |
| C | A2, A3, A5, B1, B3 and Bea | Two Lou walk cycles in both directions, the timer photo base, Jo’s first flight photo and a final six-object sheet |
| D then E | The existing five-ship sheet, then the single Manta from D1 | An optional parked ship and its overhead map view. This branch can start alongside A. |

The main request is 18 files across three messages. Their 91 entries include repeated views, animation frames and five paintings. A large batch can be split if the service limits output. Each photo is an image in its own right. A single sheet can contain six props, six poses, or eight related views. The proposed accent colours and faces of the new crew, Lou’s right sock, the order of the children and the proposed seat for the player are art direction for review. The established returned Bea takes priority over a regenerated front. No background, replacement fridge or fresh set of hulls is needed here.

## Evidence and continuity

- [Tamber](../../../../proposals/pictures_tamber_things_1/README.md) had six separable objects on a 3 × 2 sheet. [Tally](../../../tally07/Tally-art.md) used six poses per character. The [November batch book](../../../../proposals/GMQ_Gemini_Batches_v1_2026-11-29.md) records seven outputs from one message and the benefit of individual downloads. Two original example sheets are in the kit for Marc. Keep those styles out of the KIS attachments.
- The [breakfast study](../2026-12-21-painted-breakfast/README.md), [current cast](../../connected/FIRST_DAY.md) and [story routes](../../discoveries/STORY_THREADS.md) govern the visual choices. A separate reviewer checked both the live story and the prompt drafts at source revision a5148cc. The resulting edits put Jo’s pot over her eyes as Nia remembers and removed a headland that would be behind the shore camera.
- Keep the gift ribbon distinct from the blue string. Swap the closed lunch for the sandwich, then draw the loose string only if it remains. Leave the sketch, writing, sample dots, mug marks, player choice, crate count, locker keypad, movable magnet, splash of mud and floor shadows in code. Put a steel clip on the plastic card and a matching cup on the separate steel key and blue door. Keep the moon keepsake separate from battle cards. Children may miss or decline all these discoveries.
- Check Lou’s own right foot across turns and both walks. Keep one sock until Lou is told and the player leaves the room. A reload alone never replaces the boot. Test foot contact, scale and doorway clearance. Keep the original picture with three children and four mugs. Add crew marks in order of star, stripe, moon and three dots. Preserve Bea’s role behind the camera. The new timer base has four adults. Composite the actual chosen player into the empty right seat before showing the five-person photo. Check all eight cadets at this step.
- The guide supplies prompts and references only. No generated result, game change, iPad visit or pupil acceptance is claimed. When outputs return, inspect codes, cell gutters, edge spill, matching silhouettes and clue visibility at play scale. Try them in the private guest with the current walk and Bag. Keep other standing and movement needs for later only where the room or motion requires them. KIS-01–03 remain open.

## Recovery

[Plan](plan.json) · [Build](build.py) · [Template](template.html) · [Checks](check.py) · [Test log](tests/check.log) · [Desktop](tests/1280.jpg) · [Phone](tests/390.jpg) · [Digests](files.sha256)

Run from this folder with Python 3, Playwright and Chromium. The checked-in source pictures under `kit` are unedited. The ZIP is deterministic. The last command extracts only the guide into `kis-batches` inside the specified private preview root served locally on port 3000, compares its contents with the archive, then exercises the copy and recovery controls. No generator is contacted. The Google Drive copy was verified against the ZIP by size and MD5.

```sh
python3 -B build.py
sha256sum -c files.sha256
python3 -B check.py /workspace/route/play
```
