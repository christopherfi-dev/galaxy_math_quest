# Sliding doors, words on the page, and the default cadet

**Date:** 30 November 2026. **From:** the painted rooms thread. **For:** the main thread, then Marc.
Everything is **[Proposal]** unless it says [Source].

## 1. The default cadet (Marc liked "drawn steps")

- **The default is now drawn steps, with the first test cadet in all four views.** CW1's side frames were drawn from that cadet. So from every side it is one child, with the same blue-grey gloves, backpack and aerial.
- **Why not CV1 as the default yet:** with CV1 in front and back and CW1 at the sides, the child would see the cadet change when it turns. The gloves and boots go from orange to blue-grey, the backpack gets bigger, and the aerial moves. A child notices that.
- **`?cadet=cv1` shows CV1** (cut-out legs from the side).
- **When CW1-R comes,** CV1 becomes the default with its own drawn side steps.
- **When CW1-F and CW1-B come,** they get measured with the walk-cycle tool and play if they pass. The cut-out legs stay as the fallback.

**Front and back, improved in code** [Marc: "still looks a bit weird"]:
- **The lifted leg:** it rises with its knee bent (its shin shortens and tucks in). The other leg stays planted.
- **The arms:** they swing opposite the legs (a small turn and lift).
- **The body:** a small sway towards the planted leg. No rocking and no squash.
- **Strip:** `proposals/pictures_chronosia_painted_2026-11-29/cadet_default_walk_strip.webp` (walking right, away and towards you).

## 2. Sliding doors (Marc: "show it sliding open and closed")

**Every doorway on Tally Station's test page, checked on the pictures:**

| Room | Way | What is painted there | What the game does |
|---|---|---|---|
| Docking Bay | back, to the Entry Hall | a sliding double door | **slides open and shut** |
| Entry Hall | front, to the Docking Bay | no wall (the front wall is cut away) | nothing; you come in through the Docking Bay's door, which slides shut behind you |
| Docking Bay ↔ Hangar | side | open archways, no door | nothing |
| Entry Hall ↔ Greenhouse | side | open archways, no door | nothing |
| Docking Bay cargo door, Entry Hall's striped door | — | sealed, striped doors | stay shut; the words say why (sealed, or not in this test) |
| Hangar back door, Entry Hall to the Fuel Store | — | doors to rooms not in the test | stay shut, "Not in this test" |

**How the door works:**
- The painted door is the closed state. The game cuts two panels from the picture itself, following the door's own zigzag seam, and slides them apart inside the door's opening. Behind them is a dark corridor.
- **Leaving:** the cadet reaches the door, it slides open (0.45 s), then the room slides away. The door is shut again behind.
- **Coming back:** the door is open as the room slides in, then it slides shut behind the cadet.
- **Lit or dark:** the panels follow the room's light (two copies, crossfading like the room).
- **Sound:** a short soft "shhk" if sound is on. The test page has a "Sound" switch, off by default.
- **Reduce Motion:** the door changes at once.
- **Cost:** two transforms.
- **Strip:** `proposals/pictures_stardust_2026-11-28/door_slides_strip.webp`.

## 3. The book's words on the page

- **The words are now mapped onto each tilted page** with a 4-corner transform. The text area of each page was measured on `book.png`.
- **The font:** a handwritten one (Patrick Hand), in brown ink.
- **The book is drawn at its true shape.** The old box stretched it 18% taller.
- **If the words would be smaller than 13 screen pixels,** the page opens flat and big instead, as the great clock does.

| Size | Result |
|---|---|
| iPad sideways | the words lie on the page at 14 px |
| iPad upright | 12.6 px, so it opens flat |
| Phone | 9 px, so it opens flat |

- **Pictures:** `book_words_ipad_sideways.webp`, `book_words_ipad_upright.webp`, `book_words_phone_sideways.webp`.
- **Not done:** a curve near the spine. The page in this picture is nearly flat at the text, and a real curve would need the text split into strips. I chose the plain mapping.
- **The rule from now on:** every book, note and board in both worlds gets its own 4 corners measured, with the same 13-pixel rule. The Docking Bay's book is the only one on the test page today. Chronosia's boards (KP3, KP6, KB4) get theirs when their walk maps are made.

## 4. Not changed

The bottom bar ("the game's bar goes here") is untouched, as Marc asked.

## 5. Tests

- `node checks/rooms_doors_book_test.js` (new): **ALL PASSED**. It checks that:
  - the door slides open before leaving and is shut behind;
  - the door is open on the way back and slides shut;
  - Reduce Motion makes the door instant;
  - the book is on the page at iPad sideways and flat at the other two sizes.
- `rooms_test`, `rooms_alive_test` and `rooms_dress_test`: **ALL PASSED**.
- **Not done:** a real iPad.

## 6. CV1 is the default cadet (CW1-R and CW1-F came, 30 November)

- **Cut with `checks/rooms_cw_frames.py`** into `docs/rooms/img/cv1_walk_R_1..4` (209 × 440) and `cv1_walk_F_1..4` (200 × 440).
  - **Both pass the measure:** feet within 14 px and 11 px, and the helmet keeps its size.
  - **The front frames' legs differ less (0.19 to 0.29), as expected from the front.** By eye, a different foot comes forward in frames 1 and 3, so it reads as walking.
- **The flags in the new frames** (CW1-R frame 3, and all four CW1-F frames) are covered by the station badge (`checks/rooms_cv_badges.py`, boxes measured by eye on a 10-px grid).
- **On the test page:**
  - **From the side:** CW1-R, with left mirrored.
  - **From the front:** CW1-F while walking; the CV1 front picture when standing.
  - **From the back:** the improved cut-out legs, until CW1-B comes.
  - **One child from every side.** `?cadet=old` shows the first test cadet.
- **Strip:** `proposals/pictures_chronosia_painted_2026-11-29/cadet_cv1_walk_strip.webp` (right, left, away, towards you).
- **Checks:** `rooms_alive_test` (CV1 in all four views; the front and side views have their drawn frames; the back uses the cut-out; the cut-out fallback still has its legs in opposite phase), `rooms_test`, `rooms_dress_test` and `rooms_doors_book_test`: **ALL PASSED**.
