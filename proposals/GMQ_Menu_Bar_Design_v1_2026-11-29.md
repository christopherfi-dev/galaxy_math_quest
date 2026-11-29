# The menu as a row of big icons: a design note, version 1

**Date:** 29 November 2026. **From:** the game builder (the standards builder thread). **For:** the main thread, to review before anything is built.
**Why:** Marc's decision 2, 29 November [Source, `INFO_FROM_MARC.md`]: "The menu: a row of big icons along the bottom, with Type and More opening a see-through panel. The side menu goes, in the whole game, and the picture grows about a quarter." (Option B of `proposals/pictures_menu_2026-11-28/`, with A's see-through panel.)
**Pictures:** `proposals/pictures_menu_2026-11-29/`, made by laying CSS and a bar over the real game (version 111). Script: `mock_script.js` there. Not the game.
**Marks:** [Source] = Marc or the game. [Proposal] = mine. [Conflict] = the sources disagree.

**Decided [the main thread, 29 November, shown to Marc; he may overrule]:** rows (the picture, a strip of words, the bar; nothing covered); Hint as its own icon (seven icons); drawn SVG icons, not emoji; the tip "Tap Type to tell your astronaut what to do."; the bar hides during a task. The fallback (the command box beside the bar on an iPad held sideways) is kept as a note for after the class has been watched. The checks open Type through one shared helper. Built after the practice deck, the slower belt try and "Logging you in…".

---

## 1. The short version

1. **[Conflict] "The picture grows about a quarter" is true only if the words and the bar lie over the bottom of the picture.** Then they hide the station's bottom two rows (a crate, the locker, the "DOCK 3" sign) on an iPad held sideways, and **the astronaut** on a phone. A child cannot tap what is hidden. (Pictures: `bar_dock_walk_ipadL`, `bar_voltara_walk_phone`.)
2. **My pick: the words and the bar each get a row of their own, under the picture** ("rows"). Nothing is covered. The picture still grows where it can:
   - Voltara's wide scenes on an iPad held sideways: the picture takes the side panel's width, **748 × 598 → 1128 × 575 (about 40% more picture)**;
   - the station on an iPad held upright: **44 → 50.5 pixels a square (15% bigger)**;
   - a phone: the picture is **563 → 608 tall**, and the menu never scrolls off below the picture;
   - the station on an iPad held sideways: **45.4 → 43.5 (4% smaller)**. Its rooms are limited by the screen's height, and the bar takes some of it.
3. **During a task nothing changes:** the picture and the desk, as today. The bar hides. (Marc's rule: "the picture shows the task"; the desk holds words, boxes and buttons.) Picture: `bar_chrono_task_*`.
4. The bar: **Bag, Cards, Ship, Mission (only where there is one), Hint, Type, More.** Seven big buttons, each 70 × 62 px on an iPad and 48 × 56 on a phone.

## 2. Where everything in the side panel goes [Source: the game, version 111; Proposal: where]

| Today, in the side panel | With the bar |
|---|---|
| The command box ("like: push crate") and "Do it" | **Type** opens it in the see-through panel, with the Actions words under it |
| "Actions ▾": the word buttons (Do, Go, Here) | in the **Type** panel, open at once (no second tap) |
| "Hint" (a dashed word button among the Do words) | **its own icon** in the bar [Proposal: a stuck child should not have to open Type to find it]. Also kept in the Type panel. |
| Bag (the things you carry) | **Bag** opens a panel of the things. Tapping one puts its word in the command, as today, and opens Type. |
| More: My ship | **Ship** opens the ship panel (parts and tasks) as a see-through panel |
| More: My cards | **Cards** opens the cards, as today's button does |
| More: Mission (Voltara only) | **Mission**, shown only where there is a mission |
| More: Teacher, Sound, Music, the version | **More** opens them in the see-through panel |
| The mission report, the status chips | in the Ship panel |
| The game's words (the log) | **a strip of its own between the picture and the bar** (§3) |
| "Flying as …" and Log out (on Marc's server) | stays at the top, as today; Log out also in More |

## 3. The words and the bar: two ways [Proposal]

| | **Overlay** (the 28 November mock-up) | **Rows** (my pick) |
|---|---|---|
| What | The words and the bar lie over the bottom of the picture | The picture, then a strip of words (2 to 3 lines; tap it to see more), then the bar |
| Station, iPad sideways | 55.8 px a square (+23%); **the bottom two rows hidden** | 43.5 px a square (−4%); nothing hidden |
| Station, iPad upright | 50.5 px a square (+15%) | 50.5 px a square (+15%) |
| Voltara, iPad sideways | 1128 × 725; the words cover the ground the astronaut walks on | 1128 × 575; nothing hidden |
| Phone | 740 tall; **the astronaut under the words** | 608 tall; nothing hidden |
| Painted rooms (Stardust, later) | Their bottoms are kept clear for a bar [Source: the painted rooms thread], so an overlay would fit there | fits too |

**Why rows:** Marc's rule is that the picture shows the task. A child who cannot see or tap the astronaut, a crate or a door cannot play. The overlay's +23% is only on the station held sideways. The rows still give the biggest gains where the side panel was wasting room (Voltara held sideways, every place held upright).
**A middle way, if the main thread wants the overlay's size:** rows on the station, Chronosia and Xylophora (grid maps that reach the bottom edge), and an overlay on painted rooms, whose bottoms are kept clear. It costs two layouts to keep working and testing. I would start with rows everywhere.

### 3b. The painted rooms' band for the bar [Source: the main thread, 29 November: the painted rooms keep the bottom 11% of the picture clear, "the game's bar goes here"; `docs/rooms/`]

- **With rows (my pick), the bar is not over the picture at all,** so the band is simply more picture. Nothing in the painted rooms needs to move.
- **With an overlay (or the middle way on painted rooms),** the bar must fit the band. Measured on the mock-up (icons 62 px tall, 7 px padding, a 2 px border, 12 px from the bottom edge: 92 px in all):

| Size | Picture height (overlay) | 11% band | Bar as mocked | Fits? | To fit |
|---|---|---|---|---|---|
| iPad sideways | 725 | 80 | 92 | **no** | icons 52 px tall, 6 px from the edge: 70 |
| iPad upright | 1160 | 128 | 92 | yes | |
| Phone | 740 | 81 | 78 | yes, just | |

  So on an iPad held sideways the icons would be 52 px tall (still more than the 44 px a finger needs). The painted rooms' walk maps would not need to move.

## 4. The panels (Type, Bag, Ship, Cards, Mission, More) [Proposal]

- A see-through panel (light, 93% opaque), above the bar, on the right on an iPad, the full width on a phone. Tapping its icon again, tapping the picture, or ✕ closes it. One panel at a time.
- **Type on a phone covers most of the room** (picture: `rows_dock_type_phone`). So **"Do it" closes the panel**, and the answer shows in the words strip at once. The child sees what happened, then opens Type again if needed.
- **The iPad's own keyboard:** while Type is open and the box has the cursor, the panel must sit above the keyboard (`visualViewport`), or the box is hidden under it. The game's own small keyboard (`#kb`) and number pad (`#pad`) are not changed.
- The reading card ("Read…") sits above the words strip, as it now sits in the picture.

## 5. What a child does, before and after

| Today | With the bar |
|---|---|
| Tap the floor to walk; tap a thing to look | the same |
| Type a command in the box beside the picture (iPad sideways), or under it (upright, phone; it scrolls) | tap **Type**, then type or tap words; "Do it" closes the panel |
| Find "Hint" among the Do words | tap **Hint** in the bar |
| Scroll down for My ship, My cards (phone) | tap **Ship** or **Cards**: always on screen |

## 6. Questions for the main thread (and Marc only where it is his story)

1. **Rows or overlay** (§3)? My pick: rows. It goes against "grows about a quarter" in the decision, so Marc may want to see `rows_dock_walk_ipadL` beside `bar_dock_walk_ipadL`.
2. **Hint as its own icon** (seven icons, not six)? My pick: yes.
3. **Emoji icons or drawn icons?** The mock-ups use emoji (🎒 🃏 🚀 🎯 💡 ⌨️ ⚙️). Emoji differ between iPad versions. Drawn SVG icons in the game's style cost a little more and look the same everywhere. My pick: drawn icons.
4. **Does the first-time tip change?** "Tip: tap the floor to walk there" stays. A second tip: "Tap Type to tell your astronaut what to do."

## 7. What it costs [read from the code and the checks]

- **The game:** the side panel's contents move into panels. The task desk (`#toy`) stays where it is. `fit()` and `deskSet()` gain one more layout. About a day, with the pictures at three sizes.
- **The checks:** 36 of them type into the command box (`#cmd`). With Type closed, the box is hidden and a test cannot fill it. Either the tests open Type first, or a small helper does it for them (several already fall back to `act()` when the box is hidden). 7 more name the side panel's parts (`one_screen_test`, `small_worlds_test`, `still_picture_test`, `tap_words_test`, `words_fold_test`, `words_side_test`, `xylophora_test`). A new `menu_bar_test.js`: every icon at three sizes, each panel opens and closes, "Do it" closes Type, nothing tappable lies under the bar or the words, and a task hides the bar.
- **The server pages** (the Desk, the teacher's pages) are not the game, and do not change.

## 8. What could prove this wrong

- **Children may never open Type.** Today the box is always in sight, and Marc's game is a typed world. With it behind an icon, children may only tap. Watch whether the class still types. If not, a "Type" tip, or the box always shown on an iPad held sideways (there is room beside the bar).
- **Rows may feel small on the station held sideways.** Marc can compare the two pictures.
- **Seven icons on a small phone** (360 px wide) are 44 px each, the smallest a finger should tap. Check on the smallest phone the class has.
