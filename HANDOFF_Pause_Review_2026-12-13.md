# Galaxy Math Quest: everything wrong, and where the work stands (13 December 2026)

**For:** Marc, and any outside reviewer (Marc is asking ChatGPT to look).
**From:** the main thread (the conductor).
**Status:** all builders are **paused**, on Marc's word: "stop the other builders right now."

---

## 1. Where the game is

| Link | Version | Who uses it |
|---|---|---|
| Class link: `https://christopherfi-dev.github.io/galaxy_math_quest/` | **147.6** | Marc's 14 students (they log in to his server) |
| Teacher try-out: `https://christopherfi-dev.github.io/galaxy_math_quest/try.html` | **147.6** | Marc (no log-in, Teacher menu jumps) |
| Preview: `https://christopherfi-dev.github.io/galaxy_math_quest/next/` | **150.6** | testing only |

- The game is one file: `prototypes/kis_station_sketch.html` (about 18,000 lines).
- The repository is `christopherfi-dev/galaxy_math_quest`. It is **public**.
- The work branch is `claude/laughing-meitner-hyofwx`. The branch `claude/trusting-edison-vl78nc` **is the live site**: anything pushed there reaches the class.
- The standing rules for every builder are in `CLAUDE.md`. Every message and decision of Marc's is in `INFO_FROM_MARC.md`, newest at the end. Every version is listed in `HANDOFF_2026-11-20.md`, section 1.

**What the preview has that the class does not (147.6 → 150.6):**
- Tamber: signs at every way out; "take" anything you see (samples: a pinch of frost, a smear of sap...); Ilvo's branching conversation.
- Chronosia: "take" anything you see (16 kinds of sample).
- The Inventory screen: things fill the picture as cards with a short description and a picture, in two groups (Quest things, Other things).
- 59 thing pictures that Marc made in Gemini (11 Tamber, 16 Chronosia samples, 20 things that travel, 12 more Tamber).

---

## 2. Everything Marc said is wrong (13 December), and what was done

### 2.1 The side panel tells the child what to do (the biggest problem)

**Marc:** "you look at something and it says take it as a blue button and there's no other option... you find something and you say click this button look under it. There's nothing there. Click this button to look behind it. There's nothing there. Like... It's kind of stupid?" / "it feels a bit like OK I guess I'll just tap this now." / "I should be able to say take the frost. Then be happy that I could take it. Not you forcing me to take it. That's the fun part realizing oh well I got this now."

**Why it happened:**
- On 2 December Marc asked that everything named can be looked at, under, behind and in. To let a tap reach that, the main thread proposed small buttons after a tap ("Look under the bed", "Take the tray"). Marc said "keep".
- Every new world then copied the pattern. Tamber offers a suggested next action as a button in **34 places** ("Take the chip", "Take it", "Take the lantern"). Tally Station has the tap buttons.
- The checks measured coverage ("does every thing answer every word?"), never "is the child thinking?".

**What is wrong with it:**
- A list of buttons is a checklist, not a choice. The thinking moves from the child to the menu.
- It gives finds away: it shows every place worth checking.
- Most buttons say "nothing there", so curiosity becomes chores.
- On a phone the panel stacks Do, Go, Here and Bag rows under the picture: a wall of buttons.
- The KIS station does not feel like this: it was built task by task from Marc's 15 offline tasks, and the child picks the action from the general Do words.

**Done:** Marc's rule is in `CLAUDE.md` ("Does the child have agency?"). **Not done:** the buttons are still in the game (the job to remove them, 150.8 and 152, was paused).

### 2.2 Taps should be on the picture, with walking buttons on its edges

**Marc:** "I ordered the taps to be on the actual gameplay... They're touching the screen to show where to walk around within the picture and they could still have the buttons on the edge of the screen. Not in the side menu."

- Tamber and Chronosia have signs at every way out, drawn on the picture.
- **Fault found:** Tamber's Go buttons in the side panel say left / right / back / down, while the signs say ← → ↑ ↓ with a place name. Where the sign says "↑ Pine Ridge", the Go button says "back". (Job 150.7, paused.)

### 2.3 "Take anything I see"

**Marc:** "the sap. the frost. the empty anything.. I WANT TO TAKE IT! ... why does everything say 'you don't see that here'? I just said there was frost!"

- **Done (preview):** Tamber (148: 651 named things answer; samples) and Chronosia (150: 2,440 named things answer; 16 kinds of sample). A new check (`checks/named_things_check.js`) fails if any named thing is missing in those two worlds.
- **Not done:** Orrindell (146 missing), Ossaline (85), Tally Station (32); the station, Voltara, the small worlds, Xylophora, Stardust and Brindaro are not read by the check yet.

### 2.4 Conversations

**Marc:** "he asks about noon and we can't respond? terrible." / "in skyrim and fallout.. you have choices of what to ask.... some could be nice.. funny.. curious.... the conversation can last 4-5 turns and go different ways?"

- **Done (preview, 148.1):** Ilvo's talk is a tree: each turn a kind, a funny and a curious choice plus Goodbye; up to 5 turns; three endings; Ilvo remembers the last talk. The whole tree is written out for Marc: `design/tamber/GMQ_Tamber_Ilvo_Talk_148_2026-12-13.md` (all words DRAFT).
- **Not done:** no other character has a talk like this yet.

### 2.5 The game does not understand what children type

**Marc:** "it typed go... and the game said it does not know the word 'go'." / "why are you not predicting like a list of like 100 possible commands that a child might type in?... Every single noun should be something that the game recognizes almost every single adjective as well."

**Found:**
- "go service passage" answers *Tamber does not know the word "go"*. Tamber's go knows only four directions; anything else falls through, and the answer names the wrong word.
- The game has **no spelling tolerance** anywhere ("frots", "latern" fail).
- Tally, Tamber, Orrindell and Ossaline each have their own command reader with their own words.
- The checks typed only the game's own words, never what a child types.

**Done:** the rule is in `CLAUDE.md` ("Does the game understand what a child types?"). **Not done:** the shared understanding layer (151) and Tamber's go fix (150.7) were paused. Marc said yes to a list of what children type that the game does not understand (words only, no names).

### 2.6 Natural actions should be answered, and be satisfying

**Marc:** "I want to climb up the tree. It should say you climb the tree, and you see the frost mountains of the distance.. It's satisfying. The child got to have agency and authority within that world."

- **Not done:** answers for climb, sit, stand, smell, touch, listen, knock, kick, throw, drink, eat in Tamber (150.8) and Chronosia (152) were paused.

### 2.7 The Inventory

**Marc:** "Inventory button. Could fill the page. Possible quest items. Random things. Each with a small description." Grouping: Marc chose B (a thing joins Quest things only once the story asks for it or the child uses it in a quest).

- **Done (preview, 150.2 to 150.6):** the button; the things fill the picture as cards (6 a page on an iPad, 4 on a phone); a short description on each card; the full description and Look, Use, Drop on a tap; Marc's 59 pictures.
- **Open:** 9 cards a page would fit on an iPad (Marc's call); Tally's 47 pocket things have no pictures yet.

### 2.8 Pictures

**Marc:** "Do you need to start drawing things yet?... five or six at a time... the pink or magenta background for Google Gemini?" / "maybe give me more prompts to do at a time."

- **Done:** 10 sheets made by Marc, checked and cut out by code, all on the Inventory cards. Prompts: `design/tamber/GMQ_Tamber_Things_Prompt_Sheet1_2026-12-13.md`, `..._Sheet2_...`, `design/GMQ_Thing_Pictures_Batch_1_2026-12-13.md`. Records: `proposals/pictures_tamber_things_1/`, `_2/`, `proposals/pictures_things_batch1/`.
- **Remaining:** Tamber's warm plug, weight stones, short channel piece, fallen tile; Chronosia's Clockmaker's note, broken lantern, Long Spring; Tally's 47 things (waiting on whether Tally stays).

### 2.9 What "Muse" (another AI) found playing Tamber, and what was checked

| Muse's finding | Checked by the main thread | Status |
|---|---|---|
| Tamber is completable; the maths is the mechanism (fractions repair water, common multiples lock the bridge, equality moves the lift) | Agrees with the design | Good |
| The domes' doorways are facades: nothing happens; "enter house" not known | "enter" not confirmed in headless runs | Sent in 150.7 (paused); whether 2–3 domes become rooms is **Marc's decision** (needs his paintings) |
| Waiting 3–6 s at every room change; cannot hurry or queue a tap | Not measured | Not given out (proposed as a job for Muse) |
| "Sticker effect": the cadet is drawn over everything, stands on pools and far scenery | Not measured | Not given out (engine-wide) |
| Silent taps (doorways, the stream) | **Real:** on landing, while the story's "Go on" waits, a tap on the picture or a sign does nothing and says nothing | Sent in 150.7 (paused) |
| The side panel "stuck on Pine Ridge" through several rooms | **Not reproduced** with typed Go words (the panel updated on 5 screens); real taps not confirmed | Sent to be reproduced (paused) |
| Ilvo's lantern cannot be found | **Real:** it is behind the rest stone on the Sun Terraces, found only by a "Look behind the stone" button; Hint never names the stone | Sent in 150.8 (paused): a clue in words and picture; Hint as a ladder |
| Ilvo cannot be tapped | **Real:** Ilvo is not in the Here row at the Frost Combs; a tap on Ilvo gives the combs | Sent in 150.8 (paused) |
| Some rooms came up black | All 24 Tamber paintings exist and load from the live site; most likely dropped downloads in Muse's cloud browser. Black must never show anyway | Job 153 (paused): retry, the room's colour and name while loading |
| The lift: stones move after one is removed; tiny tally marks; a wrong load forces an extra trip with no warning | Not checked | Sent as 150.9 (paused) |
| Too hard for Grade 3 | Tamber is a **Grade 4 world by design** [Source: `design/tamber/Tamber_Handoff_2026-12-08/START_HERE.md`; Marc, 19 November: extend into Grades 4 and 5] | The design's own aim |

### 2.10 The repository's privacy

- **Found:** no passwords, keys or logins anywhere in the repository or its history.
- **Done:** Marc's constraint architectures (the Math Skills engine, Novus v3.4, Solon) were deleted from the repository's files. They are still in git's history and on 42 old branches.
- Making the repository private would switch off the free GitHub Pages site (the class link). Options were given; Marc chose to stay public for now.

---

## 3. The builders, and what each was doing when paused

There were **four builders** working on **five jobs** (the main thread said "five builders" earlier; it was four builders). All four were interrupted and told to save their work to their own branch, unmerged, and report. Two did; two are waiting for Marc's own word (3.1).

| Builder (session) | Branch | Paused job | State at pause |
|---|---|---|---|
| Tamber builder (`session_0175gYCVJXuob8EFJeUrhKFV`) | `claude/tamber-148-2026-12-13` | **150.7**: Go buttons say what the signs say; "go <place>" works; no silent taps; doorways answer; "enter" known; reproduce the stuck panel. Queued: **150.8** (suggestion buttons out of Tamber; natural actions; Ilvo's lantern clue and Hint ladder; Ilvo tappable) and **150.9** (the lift) | (see 3.1) |
| Station builder (`session_0175gYCVcKUpgxbu2VEKHSma`) | `claude/station-145-2026-12-11` | **151**: the shared understanding layer (about 150 verbs and phrases, every noun and adjective from the script, forgiving spelling, filler ignored, the not-understood list, a test of thousands of child-like commands) | (see 3.1) |
| Chronosia builder (`session_0175gYCW97eLGcHQV5A6V97J`) | `claude/chronosia-main-road-147-2026-12-12` | **152**: suggestion buttons out of Chronosia; natural actions answered | (see 3.1) |
| Help builder (`session_0175gYCUbUcP4DzpcZhkkj9g`) | `claude/help-after-miss-2026-12-10` | **153**: pictures never black (retry; the room's colour and name while loading; no broken icons; next rooms loaded ahead) | (see 3.1) |

Idle, not working: the painted Chronosia builder (told to stay off Chronosia), the stopped story builder (134.5/134.6, waits for Marc's own "Go on." in its session), the stopped battles-end builder (waits the same way).

### 3.1 Their reports at the pause

**Station builder, 151 (head `e86924b7`, "WIP 151 (paused)", pushed to its own branch only):**
- Done: the shared layer (`und()` inside `act()`, before every world's code): filler and articles dropped, children's phrases mapped to the game's verbs, spelling fixed to the closest known word (a tie asks "Do you mean the X or the Y?"), every word gathered from the game's text and every world's thing tables. Two small guards: Tamber's last answer no longer says "does not know the word" for a known verb; Orrindell no longer crashes when its picture is not up. Label "Sketch version 151".
- Measured by `checks/understanding_test.js`: no "not known" answers in the samples played; commands understood: station 99.6%, small worlds 99.7%, Voltara 99.5%, Brindaro 99.6%, Xylophora 99.4%, Tally 99.2%, Chronosia 98.9%, Tamber 98.9% (its go phrases left for 150.7), Orrindell 99.4%, Ossaline 99.5%.
- Half done: the not-understood list (kept in the save, last 50, no names; the Teacher menu box exists, but its counts do not show yet: one test check fails).
- Not started: the HANDOFF line, the verb list write-up, the server proposal, and the other tests. The layer rewrites every typed line, so other tests may now fail; none has been run.
- Known failing: understanding_test, one check (the Teacher menu counts); 29 checks pass.
- **Not merged. Not on the preview or the class link.**

**Help builder, 153 (head `7b16deda`, "WIP 153 (paused)", pushed to its own branch only; the work branch merged first):**
- Done: the picture guard. A failed picture tries the other format, then again after 0.8 s with a fresh copy, then the other size, then up to 8 more tries further apart. No broken-image icon shows. A room shows its own soft colours and its name until its painting arrives (colours for 131 paintings, from `checks/rooms_avg_colours.py`). `checks/picture_fallback_test.js` passes 44 checks (Tamber, Chronosia, Tally, Ossaline; pictures refused, then let through; 3 s late; walking works throughout). Label "Sketch version 153". Notes written.
- Half done: the other tests (tamber, chronosia_painted, tally, ossaline, one_screen, cadet_webp, tally_webp, parse) were stopped before any result; none has run on 153.
- Not started: Tally still loads all its rooms at once (its own later proposal). Known: with every picture refused, the cadet shows only as a shadow.
- Known failing: `checks/tally_rooms_sync.py` already fails on the base (other builders changed the game's copy of the rooms piece); 153 does not touch it.
- **Not merged. Not on the preview or the class link.**

**Tamber builder, 150.7 (nothing new pushed; its last pushed head is `3418fe2f`, 148.1):**
- Stopped mid-way. The half-done 150.7 work is in its own working copy, **uncommitted and untested**. It did not list what is done.
- It will commit only on **Marc's own word in its session** (it treats the conductor's messages as information, as its rules say).

**Chronosia builder, 152 (nothing new pushed; its last pushed head is `0c1499f`, 150, all tests passing):**
- Done, uncommitted: Chronosia's suggestion buttons are gone (a tap only looks); a Do word (TAKE added to the row) then a tap on a thing does the action, which is the tap-only way to do what the buttons did; typed words now work on the Cave Mouth's warm stones and the cougar.
- Half done: answers for natural actions (climb, sit, stand, lie, smell, touch, listen, knock, kick, throw, shake, hug, wave, drink, eat), in the game and answering on the screens tried, not checked on every screen. The edit running at the interrupt (place names in the climb lines) may be partly written.
- Not started: the painted test and the main road test still press the removed buttons; a tap-only run; the list of answers for Marc; the label; the HANDOFF line.
- Known to fail: `chronosia_painted_test` parts C, D and K, until they use a Do word and a tap. No test was run on 152.
- It will commit only on **Marc's own word in its session**.

**To keep the Tamber and Chronosia builders' half-done work** (it lives only in their sessions until saved): Marc types in each of those two sessions: "Yes, commit it as WIP and push to your own branch, then stop." Otherwise it is lost when their sessions end. Nothing of theirs reached the preview or the class.

**In short:** nothing from the paused jobs is merged, on the preview, or on the class link. The preview is still 150.6; the class link is still 147.6.

---

## 4. Decisions waiting on Marc

1. **Remove the suggestion buttons?** The main thread read "start fixing" as yes, on the preview only. Paused before anything was removed.
2. **Enterable domes in Tamber:** 2 or 3 rooms you can walk into (needs his paintings), or keep them closed.
3. **The picture of the side panel:** keep it for words, the typing box, the Inventory and Hint only, with all acting done in the picture (tap to walk and look; tap again or hold to pick up; drag to use or give)? A proposal only; not designed yet.
4. **The battle rule's three steps** (every job +1 up to 3; a mini-quest fills to 3; a world adds +3 saved).
5. **The ultra card's strength** (A, B or C, after 1,000 computer battles).
6. **The server zip** (too big for GitHub): A, two zips; B, built on the day.
7. **Brindaro's ship part:** Navigation or the Shield Generator.
8. **Inventory: 9 cards a page** on an iPad instead of 6?
9. **If Muse builds:** its own branch only; never the work branch or the Pages branch; read `CLAUDE.md` first; the main thread reviews and merges.
10. **When to move the class link** past 147.6.

---

## 5. How to resume (when Marc says)

- Each builder has its paused job written in its own session. Send each one "Resume [job]" and it carries on from its saved branch.
- Order that avoids clashes: 150.7 (Tamber) first; then 151 (the understanding layer reaches Tamber's commands only after 150.7); 150.8 and 152 can run beside 151; 153 is separate.
- Before anything reaches the class: the main thread merges, runs the tests, looks at the pictures, and moves the class link only on Marc's word, pasting the three links.

## 6. For any outside reviewer

- Read `CLAUDE.md` first: it holds Marc's rules (agency, the picture shows the task, help after a miss, everything named is really there, privacy).
- **Never print or copy line 3 of `docs/index.html`** (it holds Marc's server address). Never open student data. The repository is public.
- Do not push to `claude/trusting-edison-vl78nc` (the live site) or `claude/laughing-meitner-hyofwx` (the work branch).
