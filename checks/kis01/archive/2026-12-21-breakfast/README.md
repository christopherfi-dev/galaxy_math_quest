# Breakfast at KIS · Private room study

21 December 2026 · [Guest game](Breakfast.html) · [First view](tests/1024-entry.jpg) · [Art desk](Breakfast-Art-Desk.html) · [MacBook kit](KIS-Breakfast-Mac.zip) · [Source prompts](../../discoveries/gemini/breakfast) · [Previous paintings and failed taps](../2026-12-21-art-review/README.md)

**Scope.** Marc asked what else Gemini should make. This trial uses his second painting without modifying it. The connected guest opens directly in the Dining Hall with a temporary pilot and separate local saves. Use the normal guest for choosing a cadet, ship name and the opening. The default packer output matched the archived 21 December station byte for byte. No student or public build changed.

## Next three pictures

Use the [instructions](../../discoveries/gemini/breakfast/00-Start.txt). The Mac kit contains Room.jpeg, an exact copy of [painting 2](../2026-12-21-art-review/dining-2.jpeg), and [Cadet.webp](../../discoveries/gemini/breakfast/Cadet.webp), the unchanged front view of cadet 1. Start fresh for each image. The game supplies all contact shadows. Inspect the original pink edges at full size.

| First pass | References | Acceptance in the game |
| --- | --- | --- |
| [Front-facing Bea](../../discoveries/gemini/breakfast/01-Bea.txt) | Room and cadet | Silver curls, teal cap and apron identify the same adult. Check her beside two cadets, then behind the counter with the apron and sunrise both visible. Keep the full figure for later poses. |
| [Closed fridge](../../discoveries/gemini/breakfast/02-Fridge.txt) | Room | A narrow mint cabinet, feet on the deck, orange grip. A panel can retract upwards without a door crossing the left passage. |
| [Empty counter](../../discoveries/gemini/breakfast/03-Counter.txt) | Room | The top supports one wrapped gift and four distinct cups. No cups baked into it. The ends stay clear of the fridge and island picture. |

**Hold the next requests.** Use the accepted closed fridge to make its open state. A short, separate mustard jar belongs on the empty middle shelf. Keep one plain mug and add crew and player symbols in code. Tally's small mug pictures include their surroundings or use a different material. Try the booth and toast separately once the shape fits. Keep Kit’s island photo, the gift paper and all mug symbols in the game for now. The island photo and the old crew portrait are different clues. The accepted images, including a future view of Lou with one sock, are still outstanding.

## What changed in this guest

[Breakfast layout and provisional objects](../../connected/breakfast.js) · [Optional build mode](../../connected/pack.py)

- In the [old corner](../2026-12-21-art-review/2-rear.jpg) the cadet could stand on the blue trim. Compare [right](tests/1024-corner-1560.jpg) and [left](tests/1024-corner-440.jpg). The floor follows both oblique seams with room for boots. A shaped touch area inside each passage includes the earlier failed low tap. The supplied Tally engine still performs the approach, transition and return.
- A separate [serving counter](tests/1024-entry.jpg) replaces the temporary stacked bases and shadows. The four crew mugs sit on its top. Unwrap the fifth and [choose a fish](tests/1024-fish.jpg). [Open the fridge](tests/1024-fridge.jpg), decline, come back and [take the mustard](tests/1024-taken.jpg). No character announces its use.
- [The booth](tests/1024-toast.jpg) offers an optional look underneath. One boot print and one sock print hint at Lou's problem. Once Lou has both boots the line changes. No task, reward, Bag item or required clue was added. Lou’s temporary player art still shows two boots. The kitchen objects and Bea are simple stand-ins. The game still needs the actual cutouts and a fresh child-led test.
- [Phone portrait](tests/390-entry.jpg) shows the whole room at small scale. Try landscape or Zoom + to inspect details. Compare [tablet zoom](tests/768-zoom.jpg). Real iPad, iPhone and Mac hardware have not been tested.

## Evidence and reproduction

[Shared tests](tests/mechanics.log) · [Two-room walk](tests/two-rooms.log) · [Bag and handoff](tests/items.log) · [1024](tests/1024.log) · [768](tests/768.log) · [390](tests/390.log) · [Moving crew](tests/walk.log) · [Art desk](tests/kit.log) · [Hashes](files.sha256)

Use a full checkout with the pinned Tally guest and original cadet and robot assets. Use Python, Playwright and system Chromium. The build can take an explicit --images directory in a sparse checkout. Run from checks/kis01.

```sh
node ../../mechanics/world.test.js
python3 -B ../../mechanics/smoke.py
python3 -B ../../mechanics/smoke.py --items
study=archive/2026-12-21-breakfast
python3 -B connected/pack.py --breakfast "$study/Breakfast.html"
python3 -B "$study/check.py" --all
python3 -B discoveries/gemini/breakfast/check.py
```

For the existing private owner preview, serve only Breakfast.html at kis-breakfast/index.html and Breakfast-Art-Desk.html at kis-breakfast-art/index.html. Run `python3 -B archive/2026-12-21-breakfast/walk.py` against the local preview on port 3000. These are scripted browser visits and visual review by the Conductor. They cannot establish what a pupil will notice or choose. Recheck the near wall, booth and door boundaries after fitting the real art. Preserve the original layout and saves when considering wider adoption.
