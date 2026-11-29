# Graphs on Stardust from the skills bank: a build note, version 1

**Date:** 29 November 2026. **From:** the standards builder thread. **For:** the main thread. **Nothing here is built.**
**Why:** Marc's decision 8 (29 November, "all Picks"): the skills bank on the planets, strand by strand. The main thread agreed the order: graphs on Stardust first. [Source: the main thread, 29 November.]
**Builds on:** `proposals/GMQ_Bank_On_Planets_Plan_v1_2026-11-29.md` (section 2, graphs). Everything is **[Proposal]** unless it says [Source] or [Conflict].

---

## 1. What it is for

- **3.MD.3, a scaled picture graph,** has no live task in the game. A picture graph with a key (one picture stands for 2, 5 or 10) is the gap. [Source: `proposals/GMQ_AERO_Map_v2_2026-11-29.md`, section 1.]
- The bank already has the skills, built and tested, asked of no child [Source: the game's `LADDER`]:

| Skill | What the child does | Standard |
|---|---|---|
| `picto_read` | read one row of a picture graph; each picture is 1 | Grade 2 (2.MD.10) |
| `picto_addsub` | "how many altogether" or "how many more", each picture is 1 | Grade 2 (2.MD.10) |
| **`picto_multi`** | the same, with a key: each picture is 2, 5 or 10 | **Grade 3 (3.MD.3)** |
| `bar_read` | read one bar, the scale counts by 1 | Grade 2 |
| **`bar_multi`** | "how many more" or "altogether", the scale counts by 2, 5 or 10 | **Grade 3 (3.MD.3)** |

- **The two that matter are `picto_multi` and `bar_multi`.** The others are the way in for a child who slips. The bank does that by itself: after a second slip it teaches in small steps (`T_GRAPH`), then asks for three right in a row.

## 2. [Conflict] The Stardust story plan already has picture graphs

The Stardust story thread's scope note (28 November, not built) plans three picture-graph jobs with a key: J2 the visitors' book, J6 the star count, J15 the crew's scoreboard. It also plans J1, **the Station Handbook**: "nobody works its screens before they can read its charts". [Source: `proposals/GMQ_Stardust_Story_Scope_v1_2026-11-28.md`, section 2b.] Marc is painting the rebuilt rooms now.

So the bank strand must not be a fourth copy of the same job. Three ways it could go:

| Option | What | Cost | Against it |
|---|---|---|---|
| **A** | The bank is **the Handbook's practice** (J1) in the rebuilt Stardust. Each chapter has its worked page (the scope note's plan), then "now you": the Central Computer asks the bank's skills, chapter by chapter. | Small, once the rebuild exists. | Waits for the rebuild. |
| B | Wire it now into the live Stardust (version 108). A giver on the ship (the ship's computer) offers it after the first job. | Small now. | The rebuild replaces the rooms. The lines and the giver screen carry over; the place does not. |
| C | B now, moved into the Handbook (A) when the rebuild lands. | B's cost plus a small move. | Two places to keep in step for a while. |

**My pick: C.** It closes 3.MD.3 for the class now, and A is where it belongs. Write B's words so they already sound like the Handbook (the Central Computer, "read its charts"), so the move changes the place, not the words. **This touches the Stardust story thread's plan:** check with it (and with Marc, only if it changes his story) before building.

## 3. Who gives it, and why (draft words)

**The giver:** the ship's Central Computer. [Proposal; the scope note's J1 uses it.]
**The reason, on a screen of its own before any question:**
> The screen blinks awake. "CREW ONLY. This ship's screens show charts, not words. A cadet who cannot read a chart may not work them. Read four charts for me. Then the screens are yours."

**After the last star:** "Chart reading: passed. The screens are yours." (On the live ship, this unlocks nothing new. In the rebuild, it is J1's gate, as the scope note plans.)

## 4. The order a child meets

1. `picto_multi` first. The bank starts each skill with three questions (its "assess" step). A child who slips twice is taught in steps, and can be sent to `picto_read` (key 1) as the way in.
2. `bar_multi` second.
3. `picto_read` and `bar_read` only for a child who needs the way in. [Proposal: do not ask them of every child; they are Grade 2.]

## 5. Faults found by looking (29 November, `picto_multi` at 1180 × 745 and a phone)

The picture already fills the picture area, and reads well at both sizes: each row's pictures are clear, and the key sits under the rows. Two faults to fix before it goes live:

1. **The words come from another place.** With no Stardust lines in `BANK`, a child reads "The Gumblefish got tired of drawing…" (Voltara). Stardust needs its own lines: two for each skill it uses, eight in all, in the content file (`content/scenario_bank_numerix.json`; `scenario_bank_check.py` then learns "stardust", as it learned "xylophora").
2. **A question can be read two ways.** One theme counts *stars* and draws *stars*: "How many more gold stars than white stars are there?" with "★ = 2 stars". A child can count pictures (3) or stars (6). The key is the skill, but the words should not invite the slip. **Rule:** what is counted is never the picture's own name (count ships, drawn as stars; or count stars, drawn as dots). Stardust's own themes (`THEMES.stardust`) should follow it. Today `THEMES[where]` falls back to every place's themes, so Stardust also needs its own.

## 6. The numbers, checked before it is called solvable

`graphData` and `graphQ` were never checked on thousands of seeds. A check (`checks/stardust_graphs_check.js` or Python) on 20,000 questions of each skill, for Stardust's themes:
- every row's total is a whole number of pictures times the key (2, 5 or 10);
- four different counts, none 0 (today 1 to 6 pictures for a key above 1);
- "how many more" is never negative, and never asks about two equal rows;
- the answer is the sum or difference worked out again by the check, not read from the game;
- the longest row fits the picture's width on a phone (6 pictures today);
- no theme counts the picture's own name (section 5, fault 2).

## 7. How it is tested

- The numbers check (section 6).
- A play test at 1180 × 745, 820 × 1180 and a phone: the Central Computer's reason first, on its own screen; the graph in the picture area; Stardust's own words (no Gumblefish, no station); a slip, one more like it, then three right in a row; a second slip, taught in steps; leaving and coming back; closing and opening the game keeps the stars.
- `scenario_bank_check.py` with "stardust".
- The tracker row for 3.MD.3 (the standards thread's file) moves from "read" to "read and scaled".

## 8. What it costs

| Part | Size |
|---|---|
| Eight lines in the content file and the game's copy | small |
| Stardust's own themes (four, each with an icon that is not what it counts) | small |
| The giver screen and two `startSkill` calls on the live ship | small |
| The numbers check and the play test | about half a day |
| Moving it into the Handbook when the rebuild lands (option C) | small |

## 9. What could prove this wrong

- **The class may meet picture graphs three times** (this, J2, J6). If the rebuild comes soon, skip B and build only A.
- **The bank's flow may feel like a drill** on a planet built of stories. Watch whether children treat "read four charts" as part of the ship or as a test.
- **A key of 10 with 6 pictures is 60.** Fine for Grade 3, but check the class has met counting by 10s past 50 in pictures.
