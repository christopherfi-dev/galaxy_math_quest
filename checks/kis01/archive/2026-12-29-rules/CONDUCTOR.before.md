# KIS Station · Finish the rooms

**28 December · KIS is frozen for a private playtest.** The version is `16a67021`. Change nothing in the game until Marc has watched children play and says what comes next. [What was made, and the play-through's list](playtest/README.md).

**Claude Code · Marc’s current direction · 28 December**

Keep the progress on the Bag and jar. For this pass, fix only Pip repeating “You found my old photo!” Keep small repairs short so the focus stays on the child’s journey from arriving at KIS to repairing the ship and flying home.

Codex prepared [the isolated fix](https://github.com/christopherfi-dev/galaxy_math_quest/commit/ad3361129dac917d5ce0c275171ddbac6e0dd544) on `codex/kis-pip-greeting` from `af80dbe6`. Use that change once. Pip uses his existing locker request when the player returns. No words changed.

**Stop at two checks total. Both already passed by touch in Chromium with a guest who saw the photo and left the locker shut.**

1. Phone 390×760 · “What’s the code?” → “Which locker?” twice. Pip greeted the photo only on entry.
2. iPad 820×1180 · Same loop, then “Is that my ship in your photo?” → Back. Pip answered and returned to the locker request.

No additional runs, full suite, new audit or adjacent fixes for this change. Leave the graph and other findings for later. Keep it private. Report the result briefly, then stop.

**28 December · KIS station only.** Marc: “Do not touch anything outside from here on as we will be updating all of that anyways”. Leave space, Voltara and `flight.html` alone.

**28 December · Leaving and coming home.** [Jo, Pip, the take-off and the welcome](archive/2026-12-28-goodbye/README.md). Numbers 1, 2, 4 and 5 of the six are done, in the private version. Number 5: Nia says hello, and she and Sal show fewer buttons. Number 6, first half: Fuel Calculation has three routes, and two optional ones for a secret card. Second half: Target Practice has easier words and the task is unchanged. The six are finished (3 was withdrawn). Saved checks that expect five fuel routes need updating before the next full run. Number 4: Pip notices a repair before he asks about his key card. Number 2: ship parts that are waiting come first. Number 3 was withdrawn: the opening story already gives the reason. A local copy at `/Station.html` skips that opening, so play it from the published kind of address, or it will be missed again. Marc wants them one at a time.

**28 December · The whole journey, played once.** [What stops a child caring or finishing](archive/2026-12-28-whole-journey/README.md). No new checks were run.

**Private development only.** Use the latest `codex/tally-build-07` in `christopherfi-dev/galaxy_math_quest`. The Pip candidate is `ad336112` (`Station.html` is `3b3830bf4696…`). It isn't published. Marc's link still has `ccb604cb`. Follow [AGENTS.md](../../AGENTS.md) and the [reading order](NEW_THREAD.md#read-first), including [Chat total](../tally07/CONVERSATION.md). [Run the private game](revision/README.md#build-and-run) from `checks/kis01/revision/`. Keep the public tests, class game, accounts and saves untouched.

**Pictures for later rooms are here.** [Engine and Weapons](archive/2026-12-24-j/README.md) · [Navigation and Power](archive/2026-12-24-k/README.md). Launch and Trophy are in [H](archive/2026-12-23-h/README.md). All are now in the game.

**Previous brief · 28 December · Codex's last two Bag findings are repaired, and so are three things Marc agreed to: Pip's words about the ship, the jar and the bar graph. Codex checks them next.** [Its recheck](archive/2026-12-28-codex-bag-recheck/README.md) found three of the four fixed and one partly fixed, with nothing lost or doubled. [The Bag](archive/2026-12-28-one-screen/README.md) and [the three fixes](archive/2026-12-28-three-fixes/README.md), with pictures, players and checks · [Brief for Codex](CODEX_CHECK.md) · Save layout 16. Not published.

**28 December · A player went through the game from the very beginning.** [What they cared about, and where the main story fades](archive/2026-12-28-from-the-beginning/README.md). Marc says this game is not “just about code”, so judge it by what a child wants, understands and cares about. A try that does nothing now says “That didn’t work here.” His choice for the main story: the ship is the first one Pip fixed. Pip's new words wait for his yes. Leave Sal's story alone.

**Before that · 27 December · Codex's four Bag faults were repaired.** [Its touch recheck](archive/2026-12-27-codex-recheck/README.md) found Firefly's sum and the Crawl Tunnel shelf fixed, and giving and using things partly fixed. [What changed, with pictures and checks](archive/2026-12-27-bag-repairs/README.md) · [Brief for Codex](CODEX_CHECK.md) · Code: [bagflow.js](revision/bagflow.js), [bagflow.py](revision/bagflow.py) · Save layout 16. Marc sent the recheck with its advice to keep this work and fix the four before going further. Not published. Leave the class game, the dialogue and Tess alone.

**Before that · 27 December · The three things the recheck left open were repaired.** Firefly's sum while typing, giving and using things, and the Crawl Tunnel shelf. **Giving and using things no longer follows Tally.** Marc chose a new way the same day: touch the thing, then Give, Use or Join with, then the person or thing. No Put, no Drop. [What changed, with pictures and checks](archive/2026-12-27-repairs/README.md) · [Brief for Codex](CODEX_CHECK.md) · Code: [bagflow.py](revision/bagflow.py), [shelffix.py](revision/shelffix.py), [auditfix.py](revision/auditfix.py) · Save layout 16. Marc's instructions (27 December): “Do not publish or expand the scope yet.” “Finish these outstanding issues before moving on to new development.” Leave the class game, the dialogue and Tess alone. **Pictures:** [what Gemini still needs to make](archive/2026-12-27-gemini-list/README.md). Codex writes the prompts.

**Before that · 26 December · The audit's five faults were repaired.** [Codex's recheck](archive/2026-12-26-codex-recheck/README.md) found four fixed and one partly fixed. Marc: “Ready means these faults are fixed.” [What changed, with pictures and checks](archive/2026-12-26-repairs/README.md) · [Play it](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/rooms/?v=70144916) · Code: [auditfix.py](revision/auditfix.py) · Save layout 15. Students may start over when new KIS replaces the old one (Marc: “They can start over. The activities are all new”). That covers KIS tasks, ships and cards. Putting it in class still needs his word.

**Independent room audit · 26 December** · [Five findings and screenshots](archive/2026-12-26-codex-audit/README.md) · [Phone PDF](archive/2026-12-26-codex-audit/KIS-audit.pdf) · [Original brief](CODEX_CHECK.md). All five are repaired above. Marc has left Tess for later.

**Tally's mechanics come first.** Marc, 26 December: “We are supposed to be using the mechanics from Tally demo for everything.” Walking, doors, camera, taps and sizes come from the [Tally demo](../../WORLD_MECHANICS.md). Before changing one, film the same action in both stations. Then run [same.py](revision/tally-tests/same.py). It lists every place KIS differs from Tally's room code and why, and it fails on a new one. On 25 December the Conductor wrote a new door walk without doing this, and Marc saw it at once.

**Before that · 25 December · All twelve rooms went on Marc’s link.** [Play it](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/rooms/?v=70144916). He played the older link on a new iPad and found [faults at the doors](archive/2026-12-25-doors/README.md). He then asked for the link to the latest build “so I can test everything”. It has the Trophy, Engine, Weapons, Navigation and Power paintings and the door fixes (`c0e6bdaf…`). All 159 checks pass on it. Wait for what he finds. Only he marks a room finished. The painted drone and ammo box wait for [his Gemini picture](archive/2026-12-25-doors/GEMINI.md). **26 December:** he found the walk, the sizes of Sal, Lamp Bot and Leo, and the card order wrong. [All fixed](archive/2026-12-25-doors/README.md#26-december-the-walk-the-sizes-and-the-card) and on the same link. Asked which room’s walls look weird, he said, “I dunno. Probably one of the ones you identified.”

**Before that · Launch Bay went on Marc’s link.** After playing the jar he said, “Do launch bay”. [What changed](archive/2026-12-23-h/README.md#launch-bay). **The Observatory** (once Survey) has [five Star Map flights, a nebula in the window, name tags and Leo, who was Kit](archive/2026-12-23-h/README.md#after-marcs-replies). [Play it](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/rooms/?v=70144916) · [Pictures, changes and checks](archive/2026-12-23-h/README.md). The H, J and K pictures are all saved in the archive. On 24 December every wall, ceiling and doorway was re-aimed at [one point in the distance](archive/2026-12-23-h/README.md#how-things-line-up), as Marc and Kaem asked. Marc allowed one new test page, `docs/kis-dev/rooms/`, with its own saves. Change nothing else on the Pages branch.

**How the remaining pictures went in.** Marc agreed on 24 December, “Ok do so”. Fit Trophy, Engine and Weapons in that order as `NEXT` work in [build.py](revision/build.py). He also asked, “Can you have another agent do the K images see and start putting those in ?” **All five are fitted:** [Trophy](archive/2026-12-23-h/README.md#trophy-room) · [Engine and Weapons](archive/2026-12-24-j/README.md) · [Navigation and Power](archive/2026-12-24-k/README.md). All five are now in the default list in `build.py`, in that order. Build a scratch copy with `python3 -B build.py --out DIR`. **Save layouts:** Launch 9, Trophy 10, Engine 11, Weapons 12, Navigation 13, Power 14, the four floors 15, the tunnel shelf 16.

## First walk

All nine public rooms and three hidden places are playable. [Marc’s priority](direction/README.md) is how the remaining rooms look and feel. Compare the same action in an isolated [student copy](../../README.md#keep-what-students-already-use), [Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) and the private build. Walk from the painted Dining Hall into Survey and back. Look at the change in depth, lighting, outlines and scale. Can a child tell where to walk, what to try and what changed? The [F/G audit](archive/2026-12-23-fg-audit/README.md) is complete. Recheck its observations against the current build.

## Recommended room order

1. **H · Survey, Launch and Trophy.** Start with Survey. Check the grille before discovery, the trophy doorway from both sides, the photo, console and battle screen. The [Gemini kit](archive/2026-12-23-room-art/README.md) contains prompts and floor plans. H1–H5 arrived on 23 December and are [saved here](archive/2026-12-23-h/README.md).
2. **J · Engine and Weapons.** Check Pip’s cupboard, workbenches, Nia’s model, racks and thresholds against the neighbouring rooms.
3. **K · Navigation and Power.** Check floor cargo, chair, lift, robots and fan before and after the child acts. Verify that the room shows the result of the maths.

Work one room at a time. Keep usable objects separate from the painting. Walk through each door both ways. Check tap areas, pace, feet, shadows, what the cadet blocks, labels and reach at both zoom levels on phone and tablet. Try a plausible mistake. Leave, return and reload. Compare before and after screenshots. Get fresh eyes without hints and keep guided tests separate. Finish with a walk through all 12 spaces, including the earlier Dock, Shield Bay, tunnel, store and Dining Hall. Keep discoveries optional.

## Preserve and check

Use the [whole student checklist](../../README.md#what-every-contributor-must-preserve). Keep all 15 approved tasks, Pip’s adventure, reading time, 18 finds, card awards, visible **My cards**, computer and classmate practice from Launch, personal battles, five fitted parts, saves, flight and return. These have [private implementation and test records](revision/README.md#evidence). Before release, check a new cadet’s uninterrupted journey through reporting home, physical iPads and authorised classroom workflows.

**Marc still decides** the room verdict, Dock crate grouping, whether harder Energy Grid cargo practice stays optional, and remaining dialogue. Keep it optional meanwhile. Leave Star Map, Target Practice and Power Allocation classroom activities unchanged. Keep the [six approved changes](revision/review/README.md). Wait for Marc’s exact Firefly and little ship rescue lines, which go before the count and card. For other dialogue, lead with decisions and one reason each, then show the full old and proposed words and timing for approval before editing.

Keep messages short. Record evidence under the [existing issues](../tally07/REVIEW_LOG.md#open-kis-problems), update the [roadmap](ROADMAP.md) and [history](archive/README.md), commit and verify the development push. No publication.

<details>
<summary>Earlier trials and instructions for reference</summary>

**Dialogue** · [Six approved changes, classroom comparisons and screenshots](revision/review/README.md). Marc will play before deciding the remaining wording. Wait for his exact lines for the rescued Firefly and little ship pilots. Each will speak before the task count and card. Keep the other three classroom activities unchanged.

**Current work** · [Private KIS development](revision/README.md). Marc authorised the fixes and restoring working student features following the [F/G audit](archive/2026-12-23-fg-audit/README.md). Use the [same checks](ROADMAP.md#keep-the-class-game-working) every time. Preserve the approved maths, Pip’s story, reading delay and optional discoveries. Marc still decides grouping, the room verdict and any release.

**What is already in the code** · [Screenshots, test results and remaining checks](revision/README.md#evidence) follow the [whole project checklist](../../README.md#what-every-contributor-must-preserve). Replay the private copy from the opening or from a saved cadet. Verify classroom compatibility with isolated data before proposing any release.

**Published comparison · Dock and Shield Bay follow-up · waiting for Marc** · [Play F and G](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/fg/?v=973a4518) at the Arrival Dock. Existing guest progress carries over. A private tab starts fresh. Marc authorised the matching crates and publication of this test copy alone. [New visit and evidence](archive/2026-12-23-fg/README.md#dock-and-shield-bay-follow-up) · [Remaining Gemini kit](archive/2026-12-23-room-art/README.md).

Use `codex/tally-build-07` under [checks/kis01/revision](revision/). Keep the public tests, class game, accounts and real saves untouched.

1. Read [Marc’s decisions and reasons](direction/README.md).
2. Follow [the current order and Marc’s try list](ROADMAP.md).
3. Check [open KIS problems](../tally07/REVIEW_LOG.md#open-kis-problems). Keep the same IDs when recording evidence.

[Chat total · Tally](../tally07/CONVERSATION.md) · [Chat total 3 · KIS](direction/CONVERSATION.md) · [Conductor decision on side quests](ROADMAP.md#conductor-decision-for-discussion)

**Standing priority** · [Keep the class game working](ROADMAP.md#keep-the-class-game-working). Compare with the student version before changing a feature. Preserve the deck and its limits, the fitted ship, unfinished games, computer and classmate play. Keep [KIS-11](../tally07/REVIEW_LOG.md#kis-11--keep-the-existing-battles) open for any missing classroom evidence.

**Discovery** · The [earlier Samples trial](ROADMAP.md#free-samples) gave the answer away. This time most crates are ordinary. Use Tally Station for mechanics. After repainting, check the actual room at both scales and have fresh players report anything that looks wrong. [Dock correction and four visits](archive/2026-12-23-fg/README.md#dock-correction). Marc questioned the grouping. Compare the [student Dock](archive/2026-12-23-keep/wall/before.jpg) first. Crate grouping stays open. Keep the original reading delay. A child can miss every secret on a first visit. Stop for Marc.

**Separate test approved** · [Pip’s locker](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/locker/?v=aeda1248) · Start in Engine Bay. Tap Pip or explore first. Marc asked Pip to remember finding the paper, seeing the photo or opening the locker before anyone asks. [Details and tests](archive/2026-12-23-locker/README.md). Marc said “Pip is good.” He then requested [this new note](archive/2026-12-23-locker/reminder-390.jpg) in the development copy. The Pages link above is the original. Keep [the samples copy](ROADMAP.md#free-samples) and ordinary guest separate. No wider control change, main game reward or story expansion agreed. KIS-12 to KIS-14 remain open.

**Marc on Tess’s memory trial** · “Seems good.” Keep [the cast and Lou](ROADMAP.md#who-needs-a-story) for later. [Play the Tess memory trial](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/tess/?v=bb59f357) · Tap Tess, leave partway, try the other story and reload. The child should keep both places. The v3 words are under review. Movement, new characters and new rewards are separate decisions.

**All 15 tasks approved.** Marc’s last verdict was “Ok. It works” for Emergency Power. [The Flying Pan](ROADMAP.md#secret-people-and-side-quests) remains a proposal. Keep stories optional. Cargo ship practice in Energy Grid stays optional until he decides. Prioritise both iPad orientations, then phone.

Start with Marc’s changes. Explain why the child is there, what they see, what they decide and what changes. Build, check the words and try mistakes, guesses, help, leaving and returning. Watch a fresh AI player with no answers or code. Fix what they found. Send Marc the phone link and walking directions. Stop for his reply.

Record his words the same day. Only Marc can mark a task OK. If he says “continue” without that, ask if he played it. For a new idea ask “Change this now, or save it for later?” Keep later ideas on the roadmap. Archive replaced work, push and verify.

</details>
