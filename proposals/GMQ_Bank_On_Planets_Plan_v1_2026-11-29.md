# The skills bank on the planets, strand by strand: a short plan, version 1

**Date:** 29 November 2026. **From:** the standards builder thread. **For:** the main thread. Not built.
**Why:** Marc's decision 8 (29 November, "all Picks"): use the skills bank (`LADDER`) on the planets, strand by strand, starting with shapes. Shapes are wired on Xylophora (the origami herder, job 4 of `HANDOFF_Standards_Build_2026-11-29.md`). This note is the rest.
**Marks:** [Source] = read from the game. [Proposal] = mine.

---

## 1. What each wiring needs [Source: the game]

1. **A giver and a story reason**, told before the maths, on a screen of its own (as the young folders are on Xylophora).
2. **One call:** `startSkill(rule, giver, where)`. It runs the whole flow: ask; one more try after a slip; teach in small steps after a second slip; then three right in a row. A star and a card at the end.
3. **The place's own lines in `BANK`.** Today every skill has lines for the station, Voltara and space only. Without new lines, a child on Chronosia reads "A crystal on Voltara has this face". Two lines per skill is enough (the bank never repeats a line twice running).
4. **The picture.** Nothing to do: since the picture rule (`stageTake`), the bank's picture (`.picrow > .pic`) already fills the picture area. Checked on 29 November at 1180 × 745, 820 × 1180 and a phone, with `shape_more`.
5. **A play test,** and a row in the tracker (the standards thread's file).

## 2. The three strands, with what each costs [Proposal]

| Strand | Skills (from `LADDER`) | Where, and who gives it | Standard | Cost |
|---|---|---|---|---|
| **Clocks** | `clock_five`, `clock_minute`, `clock_elapsed` (and `clock_hour`, `clock_half` for a child who slips) | Chronosia. The Tower Keeper, after the eight clocks are fixed: "The tower's small clocks still drift. Read them for me each morning." Or a kind of time wisp. | 3.MD.1 (to the minute; elapsed time). `clock_minute` teaches the way in when a child slips, which the Cougar's clock does only with a hint. | **Small.** Three skills, six lines. One check: the bank's own clock picture (`drawPic` 'clock') must be read to the minute at full size, as the Cougar's was (its minute marks and hand length need looking at before it is wired). |
| **Graphs** | `picto_read`, `picto_multi` (a key: one picture is 2 or 5), `bar_read`, `bar_multi` | Stardust. The ship's quartermaster, in the store room: "The crew's tallies came in as pictures. Read them for me." | 3.MD.3. **The game has no picture graph today** (the map, section 1). `picto_multi` is the first one with a key. | **Small to medium.** Four skills, eight lines. Check that a picture graph at full size has pictures big enough to count, and that the key cannot be missed. Stardust's own plan (J1, J2, J6, J15) also has picture graphs: decide which comes first, so a child does not meet the same thing twice. |
| **Money** | `coins_whole`, `coins_spend`, `money_change` | Galactic Trade. The trader at the market, between trips: "Count my coins before I close." | **Grade 2** (2.MD.8). Money is not in AERO Grade 3. | **Small,** but it adds Grade 2 work to Grade 3's game. The market already practises adding and taking away within 1,000 (3.NBT.2). My pick: last, or not at all, unless Marc wants money practice. `money_change` uses baht: check that is what Marc wants on a planet. |

**Order I would build them in:** graphs (fills a gap no task covers), clocks (deepens one that is met often), money last. [Main thread, 29 November: agreed; every strand checked on thousands of seeds before it goes live.]

**Also for later, the portal log to the minute** [main thread, 29 November: option (a) now, (b) later]. Today the log's eight clocks stay at 5-minute marks: drawn 46 to 100 px wide, a single minute mark cannot be read. Option (b): tap a clock in the log to see it full size; then every log clock can show any minute (Zara's trips 20 to 40 minutes, the others 50 to 85, so a slip of a minute never changes who is ruled out). Build it **when no child is mid-case** (for example, for next year's class), because it changes the case's numbers under a child who has already written their minutes. Cost: small to medium.

## 3. What could prove this plan wrong

- **The bank's star flow may not fit a planet's story.** It ends with "A star lights up". On a planet, a star and a card for naming three shapes may feel cheap next to a quest. Watch whether children treat it as a quest or as drill.
- **One giver per strand may be too few.** If the class plays a planet once, a child meets the skill once. Quick practice (the wisps) brings it back. Wisps that ask bank skills would cost more: a new kind of wisp, about medium.
- **The bank's numbers were never checked on thousands of seeds** in the way the quests' were (`checks/scenario_bank_check.py` checks the lines, not every generator). Before a strand goes live, its generators need a seeds check (for example: every `clock_minute` minute is 1 to 59 and not on a 5; every pictograph total is what its key says).
