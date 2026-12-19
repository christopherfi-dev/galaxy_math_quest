# What if I walk straight past Jo?

[Download this walk from GitHub](../archive/2026-12-19-arrival/KIS-Arrival.html) · [Build and test](../connected/README.md) · [Earlier sketch](README.md) · [Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) · [Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/)

**19 December 2026 · Arrival Dock · connected guest study**. This experiment starts once a cadet has control. Five minutes is a suggested observation window. There is no timer. The story introduction, naming and Skip still need their own integrated test.

## What can I see?

[<img src="../archive/2026-12-19-arrival/evidence/tally-approach.jpg" width="395" alt="Tally's painted Docking Bay with a floor-mounted ship and open aisle">](../archive/2026-12-19-arrival/evidence/tally-approach.jpg)
[<img src="../archive/2026-12-19-arrival/evidence/1024-start.jpg" width="395" alt="KIS trial with three ways out, Jo, the ship, a locker and two groups of crates">](../archive/2026-12-19-arrival/evidence/1024-start.jpg)

Tally's ship sits on a floor pad, with a clear path around it. The temporary KIS ship still reads like a small model on a shelf. Jo looks like a portrait. Keep the aisle, try a grounded ship and a full-height Jo at cadet scale in the next layout comparison. This is a reason to hold the art batch.

| Approach | Left | Centre | Right |
|---|---|---|---|
| Rear wall | Moon locker and stacked boxes | Door to Dining Hall | Clipped note, ship on mat, Jo |
| Walk across | Shield Bay | Clear path in both directions | Navigation Bay |
| Near the player | Two scuffs, one loose crate | Arrival point | Open floor |

The diagram is for designers. Let a child find the doors and objects by sight. The three exits worked on a round trip without a conversation, code or maths prompt. The ship and Jo remained available on return.

## What if I stay?

[<img src="../archive/2026-12-19-arrival/evidence/768-hello.jpg" width="230" alt="Jo offers three short questions and Leave">](../archive/2026-12-19-arrival/evidence/768-hello.jpg)
[<img src="../archive/2026-12-19-arrival/evidence/768-knocks.jpg" width="230" alt="Jo explains what two taps mean">](../archive/2026-12-19-arrival/evidence/768-knocks.jpg)
[<img src="../archive/2026-12-19-arrival/evidence/768-return.jpg" width="230" alt="Jo remembers the player's gesture after returning">](../archive/2026-12-19-arrival/evidence/768-return.jpg)

Jo taps the ship twice. “Every pilot remembers their first ship.”

- **Your first ship?** The Flying Pan was made from two chairs. Ask whether it could fly or who else was there. The answers give the pot and old photograph meaning later.
- **Why two taps?** “My pilot did that for me. It means ‘Come back safe.’” The child can now choose **Knock twice** on the ship. One deliberate button press is enough. Jo answers, and remembers on return. The exchange is conveyed in text. No token, credit or launch condition changes.
- **How do I fly mine?** Jo mentions five parts. A follow-up points out the lights on the mat. The child decides whether to inspect it. Shield Calibration is still a preview.
- **Leave** ends the conversation. The first visit and later photo conversations share Jo. Existing moon-card choices keep their own priority.

## A locker with a question

[<img src="../archive/2026-12-19-arrival/evidence/768-code.jpg" width="230" alt="The locker asks only for the secret code">](../archive/2026-12-19-arrival/evidence/768-code.jpg)
[<img src="../archive/2026-12-19-arrival/evidence/768-note.jpg" width="230" alt="A separate note asks the cadet to count the boxes in the stack">](../archive/2026-12-19-arrival/evidence/768-note.jpg)
[<img src="../archive/2026-12-19-arrival/evidence/768-count.jpg" width="230" alt="The same array shown up close, with optional row description">](../archive/2026-12-19-arrival/evidence/768-count.jpg)

We moved the paper away from the keypad. A crescent on each connects them. At first the paper sat close to Zoom. [The first pass](../archive/2026-12-19-arrival/first-pass/768-start.jpg) led to a lower, larger note. The locker only asks “What’s the secret code?” A guess is allowed. A wrong one lets the player try again or leave. The paper can be read at any time.

The middle of the puzzle belongs to the child. The shelf shows 2, 3 or 4 equal rows of 3 or 4 boxes. Inspecting it gives a larger picture. The row description is optional and withholds the total. The separate floor crate never counts. A new game chooses the arrangement once. Earlier study saves retain three rows of three. An open locker can still hold the magnet if the child walks away.

**Teacher observation** · After a child opens it, ask “Can you show me how you counted?” A child can point to individual boxes, count groups or explain equal rows. If two children both get 12, have each sketch the stack. Three rows of four and four rows of three can produce the same code. A correct entry alone cannot distinguish reasoning, copying and luck.

## What if I move the other box?

[<img src="../archive/2026-12-19-arrival/evidence/1024-push.jpg" width="520" alt="The crate moved left along the floor, exposing steps beside it. The pilot can leave.">](../archive/2026-12-19-arrival/evidence/1024-push.jpg)

Two scuffs suggest a direction. Push moves the crate left. Its shadow and blocked footprint follow it. Tapping the moved box describes its position. The steps have their own target. A dark tunnel still needs light. The optional ladder remains a separate discovery. This arrangement tests a possible improvement to the earlier impression of floating. The released painting still needs separate inspection.

## What should a person check next?

Let a pupil try the room before showing these pages. Wait for their first decision. Do they think the small rocket is their ship? Do they notice Jo, the note or the loose crate? Watch a child who walks away. What brings them back? Observe an actual iPad and two cadets with different discoveries before judging scale or giving a class the activity.

Pip's location remains a design question. The earlier sketch places Pip in Shield and the walk uses Engine. Kit crossing the Dock, the rolling lid, the wrench and vent, the robot repair, narrated introduction and launch callback remain outside this pass. No live pupil records or Pages changes.

## What was tested at 732730d?

[First iteration](../archive/2026-12-19-arrival/first-pass/) · [Final screenshots and logs](../archive/2026-12-19-arrival/evidence/) · [Test source](../connected/check.py)

All eight scripted Chromium checks passed with the reading guard on. The first iteration used the opposite orientation for the three new walks. The revised layout passed the following checks.

| Size | Checks | What was observed |
|---|---|---|
| 768 × 1024 | jo, boxes | The remembered gesture survived a return and reload. A wrong guess, the separate note, a 12-box close-up and leaving the magnet for later worked. |
| 1024 × 768 | past, arrays | Crossed all three thresholds and came back before asking Jo. Examined the moved crate after reload. A synthetic test counted the rendered faces in all six layouts, opened the locker without reading the note and restored a previous layout at a safe standing point. |
| 768 × 1024 | people, keys | The jar, two string routes, moving mechanic, magnet, key, card with a steel clip, chart and Trophy Room still worked. |
| 1024 × 768 | passage, flight | Dark steps, working switch, two-way ladder, photo, locked lift, cargo and the partly completed odd-number grid still worked. |

The 27 shared unit checks passed. A second build matched the saved HTML byte for byte. These are developer checks with generated inputs. The earlier independent reviewer played the preceding study. No fresh pupil, physical iPad, second live client or new zoom comparison was part of this pass.
