# The full picture with a menu button: pictures (3 December 2026)

**Mock-ups, not the game.** CSS and two buttons laid over the real game (version 124.3) by `mock_menu.js`. The game file is not changed. For the run, the script writes a copy beside the game (so the paintings load) with one change, the station's map drawn 64 px lower, and deletes the copy at the end.
Run: `node proposals/pictures_menu_2026-12-03/mock_menu.js`

**Marc decides on these pictures before anything is built.** [Source: Marc, 28 November, the full picture with a menu button; 3 December, "a full play image... a hamburger that drops an overlay that is mostly transparent. On the right. But then you can minimize it"]

## What the pictures show [Proposal]

- **Outside a task, the picture fills the screen.** The side panel goes.
- **Two see-through buttons in the top right corner:**
  - **🎒 Bag:** opens a small see-through box with what the cadet carries.
  - **☰ Menu:** opens a see-through panel on the right with the typing box, Actions, the Bag, and More (Mission, My ship, My cards, Teacher, sound, music). Tap the button again to close it.
- **The story words have a new home:** a see-through box at the bottom of the picture. It shows the newest sentence whole, from its first word. Today the strip under the picture starts mid-sentence ("month. Then make a picture graph..."). A very long sentence grows the box up to 45% of the picture, then scrolls from its start.
- **During a task, nothing changes:** the desk stays beside the task's picture (`task_walk_*`).
- **The station's map moves down,** under the two buttons. Otherwise the buttons cover it.

## The files

Sizes: `ipadL` 1180×745 (iPad sideways), `ipadP` 820×1180 (iPad upright), `phone` iPhone 13 (390×664 in Safari).

| Name | What it shows |
|---|---|
| `tally_now_*`, `dock_now_*` | today, version 124.3 |
| `tally_walk_*`, `dock_walk_*` | the ☰ way, walking around (menu closed) |
| `tally_menu_*`, `dock_menu_*` | ☰ open |
| `tally_bag_*` | 🎒 Bag open (a wrench carried) |
| `task_walk_*` | a task (the Shield Bay's mini battle) with the ☰ way switched on: unchanged from today |

## Measured

| | today | the ☰ way |
|---|---|---|
| Tally Docking Bay painting, iPad sideways | 748 × 421 | 1148 × 646 (2.4 times the area) |
| Tally Docking Bay painting, iPad upright | 768 × 432 | 788 × 443 (almost the same) |
| Tally Docking Bay painting, phone | 338 × 190 | 358 × 201 (almost the same) |
| KIS Arrival Dock, one floor square, iPad sideways | 45 px | 56 px |
| KIS Arrival Dock, one floor square, iPad upright | 44 px | 52 px |
| KIS Arrival Dock, one floor square, phone | 34 px | 36 px |

## What the pictures say [Proposal]

- **Sideways: the ☰ way is a clear gain.** The painted rooms are wide (16:9), and sideways they were held back by the side panel. The KIS rooms gain less (about a quarter), because they are nearly square.
- **Upright and on a phone: keep today's layout.** The paintings are held back by the screen's width there, not by the desk, so the ☰ way gains almost nothing: only black space above and below the painting. And it hides the typing box behind a button, where today it is always there.
- So the proposal is: **the ☰ way only on an iPad held sideways,** outside a task. Upright and on a phone, as today, but with the same new home for the story words (the whole sentence from its start).

## For Marc to decide

1. The ☰ way sideways: yes or no?
2. Upright and phone: keep today's layout (proposal), or the ☰ way there too?
3. The two buttons: 🎒 Bag and ☰ Menu (proposal), or ☰ alone?
4. The story words: the see-through box at the bottom, showing the newest sentence whole (proposal)?

## To check once it is built

- Do children find their Bag and their Cards without help?
- Taps on the floor under the story box still walk there (the box must let taps through).
- The reading card (`#card`) and the number pad still sit where they can be seen and tapped.
- Turning the iPad with ☰ open: the panel closes, or moves to the upright layout.
