# The moon locker and Nia’s safety test

[Play KIS development](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/) · [What the six reviewers found](../2026-12-21-text-review/README.md) · [Original KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

**21 December 2026 · KIS-01 and KIS-03 · Development only.** The owner asked for a review of every piece of student language, a reason to use the paper and a moving odd-number activity about restraint. This is a first set of changes from that review. The public guest still awards Engine and Shield only. Weapons remains practice. No account, classroom, draw odds or other public game changed.

## Try two short visits

1. Start with [the paper](wide-note.jpg) at the right side of Arrival Dock. Can you say why you might cross the room? Try [the locker](wide-locker.jpg) first on another visit. You can leave, find the matching moon, use the equal rows in your own way and turn down the magnet. The single crate on the floor is a separate discovery.
2. Go right through Navigation Bay and up into Launch Bay. Touch the twin practice cannons beside the desk. Try [a mixed group](current/1024-start.jpg), [an even tap](current/1024-held.jpg) and [a group where every number is even](current/1024-no-shot.jpg). A player who previously unlocked the cannons can choose **Try moving targets**. The old stars stay theirs.

The former paper gave a counting command. Now it reads **“For the next cadet”** and **“I left you a surprise in my locker. I used the number of boxes stacked by the wall as my code.”** The original moon appears in both close-ups. The code still comes from the room, including old saves. A correct one-digit number with a leading zero works. A wrong guess never discloses the solution. Opening the door replaces the previous failure in the room log.

The test gives a reason to decide when to fire. Odd numbers are practice targets. Even numbers are our ships. A safety switch blocks a shot at an even number. **Let them pass** is a decision the player makes. With an odd target still flying, the feedback names a missed number and its final digit. Only the current group restarts. Six groups reuse the guest’s 36 numbers and 16 odds. One group has no odd targets. Motion can pause. A reduced-motion preference starts still. There is no extra speed penalty on top of the maths. The separate timed target wall still asks the player to reach a suitable even total.

An earlier unlock is labelled **Unlocked**. The button **Practise again** draws fresh groups. Leaving a repeat keeps both **Resume practice** and the original firing control available. A return to saved stars acknowledges them without claiming another shot. Progress in the target wall, parts, draws and card awards is separate.

## What else changed

- The guest hides inherited Teacher material with solutions and irrelevant world controls. Its development-only removal is a presentation change, never an account security boundary. A command example opens the map. Mission now has KIS text and a KIS accessible name on both first entry and return. Compare the [prior state](prior.log) and [phone checks](landscape.log).
- Pip’s lost tin now comes up in a complete exchange. Pip no longer sends a cadet standing beside him to find Pip after three tasks. Jo recognises an installed engine without claiming to have heard it run.
- Kit saves half a sandwich after the mustard is shared. Taking string alone leaves a sandwich on the paper. Bea’s photo question follows the timer. Jo can remember Bea holding the camera without denying the later photo. Sal leaves the far shore open to investigation.
- A Shield chance of 1 in 5 or 4 in 20 now counts for a [tray of 2 in 10](equivalent.jpg). The model shows the tray and 20%. The changed tray still calls for a percentage. A correct fraction alone gives no bonus. The Energy Grid voice gives the before and after values and leaves the difference to the child. Help can still offer the colour cue.

## What the checks mean

[Independent player notes](visit/observations.md) · [Independent editorial follow-up](second-reading.md). On [the first candidate](https://github.com/christopherfi-dev/galaxy_math_quest/tree/8de20a1a4b9b36540bb9f4406188e6fc4baf61de/checks/kis01/archive/2026-12-21-range), a reviewer used the screen alone and typed digits in a second profile. They were told where to start, knew a locker existed and paused the motion. They spotted the [contradictory log](visit/stale.jpg) and [praise under a different group](visit/none.jpg). The [new success log](wide-opened.jpg) and the words “in the last group” address both. The reviewer had earlier read Power Bay and had no role in writing this implementation. This was an adult AI review.

- [First phone locker run](boxes-390.log) and [tablet route](tablet.log) predate the final wording. [Photo route](photos.log) covers the crew picture, both routes and a return. [Landscape](landscape.log) includes opening, reload, typing, locker, motion preference, instructions, help and an even tap. [Upgrade from the previous published guest](upgrade.log) preserves a prior correct selection. These checks used the builds before the final replay clarification.
- [Current walk](current.log) uses physical touch coordinates in desktop Chromium at tablet size and checks wrong answers, help, mobility, returns, 16 hits, a no-shot group, two stars and Nia. [100 synthetic saves](saves.log) include different earlier selections, old completed games and a replay that can be put aside. [Math probes](math.log) capture spoken text before playback and exercise equivalent fractions and incorrect responses. They cannot tell us what children understand.
- The earlier [phone command check](first/wide.log) exposed the runtime placeholder and then tried to dismiss a choice with the wrong control. [A focus check](focus/upgrade.log) found a stationary target after reload. The focus now starts on the heading. [An incorrect test expectation](migration/upgrade.log) expected retries to clear previous hits in other groups. The corrected test checks their preservation.

**Still open.** Observe a child on the actual iPad, without telling them to look for a locker. Ask what they think the writer wants and why they might pass without firing. Check keyboard, finger accuracy and speech with VoiceOver. Check whether six groups feel repetitive and whether the pause control is clear during a failed attempt. Other review decisions remain proposals, especially the water rule in Survey, paired fire in Weapons Bay, and clarity about which courses currently award parts.

## Reproduce

[Source and exact guest](https://github.com/christopherfi-dev/galaxy_math_quest/tree/22999393bac102ee88ed6b29ee6b99e7740ce9e3/checks/kis01) · [Offline HTML](KIS-Cadet.html) · [Matching rebuild](rebuild.log). Run the following from this folder with Python Playwright, Chromium, Git history and the recorded game source.

```sh
python3 -B rebuild.py
python3 -B ../../connected/check.py KIS-Cadet.html boxes --width 390
python3 -B ../../connected/check.py KIS-Cadet.html photos --width 1024
python3 -B ../../connected/check.py KIS-Cadet.html cannons --width 1024
python3 -B ../../connected/check.py KIS-Cadet.html cannons --previous ../2026-12-21-first-paint/KIS-Cadet.html --width 390
python3 -B controls.py --verify
python3 -B patrol_cases.py
python3 -B math_checks.py
```

## Development release

[Pages update](https://github.com/christopherfi-dev/galaxy_math_quest/commit/873aa061968adb2ea1955719b7746906b988cd9d) · [Successful deployment](https://github.com/christopherfi-dev/galaxy_math_quest/actions/runs/50819299489) · [Remote commit and blob](publish.log) · [Byte comparison](pages.log) · [Phone launch](public.log) · [Dock](pages-dock.jpg) · [My Ship](pages-ship.jpg). The guest served from the unversioned URL matched the release after deployment. Only docs/kis-dev/index.html changed on claude/trusting-edison-vl78nc. The next authorised development release should compare against blob 043f5255cf25aa696f2a39e4b2065e4b8ead9ce3 with the [guarded helper](../2026-12-21-engine-core/publish.sh) after a fresh walk and review. Preserve the original guest in Git. KIS 07, Tally and classroom access stay separate.
