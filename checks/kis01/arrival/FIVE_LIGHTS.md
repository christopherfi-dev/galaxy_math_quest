# What did you leave under your ship?

**20 December update** · [Shuttle 3](../shield/repair/README.md) is the first choice on the pad. One shield has five sections. The earlier study below remains available from **Practise sharing** and retains its own progress. A green pad can reflect either activity. The repair status and Jo's reply distinguish the rescue.

[Download the whole guest](../archive/2026-12-19-mat/KIS-Five-Lights.html) · [Source at 8540abb](https://github.com/christopherfi-dev/galaxy_math_quest/commit/8540abb7b18ac50b9a7e310373fab2c2990f70d6) · [Repeat the checks](../connected/README.md) · [Pictures](../archive/2026-12-19-mat/evidence/)

[Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Play Tally Station](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

**19 December 2026 · Arrival Dock practice.** These pictures open on a phone. The HTML is a separate offline guest. Use **Download raw file** and the local browser instructions on the rebuild page. Both public links still open the existing games.

## Let the pilot decide

Start with **“Show me what you want to try.”** A child can explore the wing, talk to Jo or go through a door. Watch whether they notice the lights. If they try the shield, ask **“Where do you think the rocks got through?”** Wait for them to point. Listen for a reason. A tap on a dent alone tells us little about division.

![The test shuttle has the same 35 tokens as the pilot but two weak sections.](../archive/2026-12-19-mat/evidence/1024-test.jpg)

For the adult, tap the ship or a light, **Look at the pad → Try it**. Either weak section opens the way to the pilot's own ship. Both ships have 35 tokens. The job is to change how they are shared. The four-section model in [Shield Bay](../shield/README.md) is a different practice.

## Is it still my work?

| Before leaving | After returning |
|---|---|
| ![KIS 07 with a 6, Add 1 and a token.](../archive/2026-12-19-mat/before/leave-before.jpg) | ![KIS 07 with a blank answer, empty mat and My group.](../archive/2026-12-19-mat/before/leave-after.jpg) |
| ![New guest with a 6, Add 1 and a token.](../archive/2026-12-19-mat/evidence/1024-before.jpg) | ![The same work after leaving.](../archive/2026-12-19-mat/evidence/1024-returned.jpg) |

The [pinned KIS 07 handler](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L4640-L4705) kept the supply. Both [Leave and page reload](../archive/2026-12-19-mat/before/check.log) lost the child's work. For this comparison the [reference probe](../flight-checks/mat_reference.py) sets the total to 35, uses the original handlers and skips the reading delay. The new [touch journeys](../connected/check.py) enter from the Dock with the reading guard enabled.

The [new reload](../archive/2026-12-19-mat/evidence/1024-reload.jpg) keeps the same incorrect idea. [Help](../archive/2026-12-19-mat/evidence/768-help.jpg) lets a child deal six tokens between three ships without changing their own shield. In a longer test the pilot [left 7, 6, 7, 6 and 6](../archive/2026-12-19-mat/evidence/1024-before-jo.jpg), spoke to Jo, walked to Shield Bay and back, then reloaded. [The same groups, entered 7 and Take 1 back returned](../archive/2026-12-19-mat/evidence/1024-after-jo.jpg). Only a confirmed **Start over** clears the whole attempt during normal play. Storage is local to this guest and browser.

## What counts as evidence?

- **“I think it’s seven.”** Entering 7 on an empty mat still leaves a job. With **My group** the child chooses a section to receive that many tokens. Changing the number leaves existing groups alone. A tap replaces just that section’s group.
- **“They’re all the same.”** [Five groups of six](../archive/2026-12-19-mat/evidence/1024-six.jpg) leave a pile. Ask **“Where could those last tokens go?”**
- **“I used them all.”** A child can use **Add 1** before making a prediction. [An empty pile with uneven sides](../archive/2026-12-19-mat/evidence/768-uneven.jpg) still needs attention. Try **Take 1 back**. If all five groups are equal and the [number differs](../archive/2026-12-19-mat/evidence/768-rethink.jpg), the game keeps the model and asks the child to count one group again.

| First drawing | Revised drawing |
|---|---|
| ![Tokens crowded together near the hull.](../archive/2026-12-19-mat/before/768-balanced.jpg) | ![Five groups with space between them.](../archive/2026-12-19-mat/evidence/768-balanced.jpg) |

The first version passed both walks. The tokens looked like one ring around the ship. Moving them into the sections leaves space between groups. Ask a pupil to show one group, then show how they know all 35 are there. On success the [five pad lights turn green](../archive/2026-12-19-mat/evidence/1024-green.jpg). The result describes only this sharing practice. There is no new part, card, mark or launch permission.

## What we checked

| Journey | Landscape | Portrait |
|---|---|---|
| Enter a number, leave, reload, use help, ask Jo, travel and finish | [1024 × 768](../archive/2026-12-19-mat/evidence/mat-1024.log) | [768 × 1024](../archive/2026-12-19-mat/evidence/mat-768.log) |
| Cancel and confirm a reset, try all 35 in one section, deal singles, correct both kinds of mistake, reopen | [1024 × 768](../archive/2026-12-19-mat/evidence/deal-1024.log) | [768 × 1024](../archive/2026-12-19-mat/evidence/deal-768.log) |

The [pad, zoom and Navigation route](../archive/2026-12-19-mat/evidence/cradle-1024.log), [Jo’s two taps](../archive/2026-12-19-mat/evidence/jo-768.log) and [walking past the ship](../archive/2026-12-19-mat/evidence/past-768.log) also passed.

Both routes reopen a finished shield, visit the wing and decline the wrench. The [model checks](../connected/mat-model.test.js) cover every distribution of up to 35 tokens across five sections with 7 entered, plus invalid saves and corrections. [Six results](../archive/2026-12-19-mat/evidence/model.log) · [28 shared checks](../archive/2026-12-19-mat/evidence/core.log) · [Checksum](../archive/2026-12-19-mat/files.tsv).

**Limits.** These are scripted Chromium touch checks. We used the fixed Arrival example to compare the same attempt each time. The public game varies the supply and can use a physical teacher check. This study has temporary art and local storage. Test reading, tap accuracy, group recognition and voluntary return on a physical iPad with pupils. KIS-01–03 and recovery of the editable KIS 07 bundle remain open.
