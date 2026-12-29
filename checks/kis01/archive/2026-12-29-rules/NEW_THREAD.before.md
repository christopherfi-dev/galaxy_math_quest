# Galaxy Math Quest Conductor handoff

**Current assignment** · [Finish the remaining rooms in the private build](CONDUCTOR.md). **Asked to check the finished rooms instead?** [Start here](CODEX_CHECK.md). Follow the reading order below. The F/G audit farther down is a completed assignment.

**Latest dialogue decisions** · [Private playthrough and remaining decisions](revision/review/README.md). Only the six requested changes are in this update. Wait for Marc to supply the two pilots’ rescue lines. Follow the [review order](../../AGENTS.md) before further dialogue changes.

Take over on `christopherfi-dev/galaxy_math_quest`, branch `codex/tally-build-07`. Record the current remote head. Use the same revision for the instructions and evidence. If a sparse checkout omits a file, read it with `git show HEAD:path`.

**Start with the [private development copy](revision/README.md) and [carryover checks](ROADMAP.md#keep-the-class-game-working).** After the [audit](archive/2026-12-23-fg-audit/README.md), Marc instructed us to implement the fixes in the private copy. This supersedes the earlier stop. Keep all 15 approved jobs, Pip’s adventure and reading time. No publication, class changes or migration. Marc retains the room verdict and crate grouping decision.

## Read first

1. [AGENTS.md](../../AGENTS.md) and [what students already use](../../README.md#keep-what-students-already-use), then this page. Start comparisons with the class client. The [card and battle checks](archive/2026-12-23-student/README.md) show why.
2. [Marc’s decisions](direction/README.md), [current Conductor status](CONDUCTOR.md) and [KIS history](TAKEOVER.md). The older guest links in the history are comparisons.
3. Read Marc’s **Chat total** Google Doc from his opening message for the mindset behind Tally Station. Its [public GitHub copy](../tally07/CONVERSATION.md) omits private material. Use that copy if Drive is unavailable. Keep the original link and personal details out of public records. Use the [KIS conversation](direction/CONVERSATION.md) for later decisions. Historical proposals and claimed test results need checking against Marc’s latest words and the actual game.
4. [World design](../../WORLD_DESIGN.md), [Tally mechanics](../../WORLD_MECHANICS.md), [comparison checklist](TALLY_PARITY.md) and [roadmap](ROADMAP.md).
5. [Open KIS register](../tally07/REVIEW_LOG.md#open-kis-problems) and the relevant entries including KIS-11 to KIS-14, then the [role guide](../tally07/roles/README.md), [role history](../tally07/roles/STATE.md) and [Conductor duties](../tally07/roles/conductor.md).

## What is waiting for Marc

All 15 maths tasks and Pip’s locker adventure have his approval. **The latest F/G revision has no verdict yet.** Marc played earlier builds. Do not infer approval from “continue”, publication or a passing test. The latest revision changes the room framing, stairs, locker detail, poster and switch, rocks, green button position, retry layout and Jo, Rae and Sam’s replies. The reading timer stays as it was.

The private root begins with cadet choice and Earth for a new player. The published F/G comparison and the private Dock shortcut start in the Arrival Dock. He can judge the scale and grouping of the crates, the feeling of finding the stairs, Earth, Pip’s locker and the crew’s reactions. The left door goes to Shield Bay for the grates, wall fittings, screens and Rae. Does the place make him want to poke around again? His verdict on the grouping is still open. Only real student play can establish whether one discovery leads to further searching over time.

## Fresh audit brief

**Completed 23 December 2026.** The following is the original brief. See [four visits and returns](archive/2026-12-23-fg-audit/PLAYERS.md) and [what remains untested](archive/2026-12-23-fg-audit/METHOD.md#limits-and-reruns). Do not repeat the assignment unless requested.

**Pin the version.** Pages commit [973a4518](https://github.com/christopherfi-dev/galaxy_math_quest/commit/973a4518a321164053a1dd65be8b3d02d05326f5) changed only `docs/kis-dev/fg/index.html`. The [deployment succeeded](https://github.com/christopherfi-dev/galaxy_math_quest/actions/runs/51318236444). A query string alone cannot freeze a live page. Check the served bytes when possible. If access is blocked or the page has moved, serve the matching [Station.html](archive/2026-12-23-fg/Station.html) unchanged on an isolated origin and state the limitation. Both files have SHA-256 `0d2fa7add2c6de69197ed087d0c0ec11b99688cb1bbbc507f71a9ca06d1d2cdf`. The previous environment got HTTP 403 on direct access. The four earlier visits were during development.

**Play before consulting the solution or old reports.** Play it yourself and run four new AI players in separate empty profiles, two landscape iPads, one portrait iPad and one phone. Stagger them if needed. Start each without inherited context. Give only the game address, device, screenshot and touch controls, and an invitation to play freely and report anything that looks or feels wrong. No code, DOM, chat, walkthroughs, named targets, hints or answers. Ask what they cared about, what surprised them, what they would tell a friend and what they want to do next. Give them a chance to return with their own saves. Keep first visits, return visits and guided checks separate. No tap quotas or discovery targets.

**Think like a child.** What am I here for? What can I see? What seems worth trying? Does a reasonable idea get a believable response? Can I tell what changed because of me? Tally’s vent mattered because it became a useful shortcut. Finding nothing on a first visit is fine. Follow the child who helps Jo first as seriously as the child who inspects the room. Ask whether a secret feels special once found. Do not add hints because someone missed it.

**Cover the whole published guest yourself.** Review the actual screenshots and reproduce problems. After free play, check the [prior evidence](archive/2026-12-23-fg/README.md#dock-and-shield-bay-follow-up) for gaps. Walk all nine public rooms and three hidden places, both ways through exits. Compare Tally and the student KIS Dock. Inspect room scale, depth, labels, occlusion, light, reach, map secrecy, zoom, rotation and foreground objects before and after interactions. Recheck Sam’s label over the helmet, Jo’s label size, Bag scrolling and reward panels. Try the passage, switch, ordinary finds, grates, Free Samples, the physical Cargo Load and Pip’s note, photo, locker and key card in different orders. Test refusals, believable wrong actions, returning and reloading.

Read the actual words aloud in context. Check the 15 approved jobs for regressions, including wrong answers, help, retries, partial progress, physical consequences, cards, animations, part choices and fitting. Compare battle access and deck behaviour with the carryover record. Distinguish features absent from this guest from regressions. Use isolated guest saves only. No class actions or real accounts.

**Report and stop.** Record coverage by room, device and state, independent observations, screenshots, exact words, child impact, reproduction steps, priorities and untested areas. Separate AI impressions, simulated devices, real pupils and Marc’s decisions. File evidence in the development archive, link it under existing review IDs, refresh the roadmap and handoff, push and verify. Give Marc a short phone summary with what worked, the biggest problems, a recommendation, evidence and the few decisions he still owns. No game edits, release or next batch during this audit.

## After the audit

Discuss the original tightly stacked supplies and single loose wall crate against the current trial with Marc. Preserve equal commands and ordinary outcomes. Keep the Energy Grid cargo ship decision open. See the [current room priority and art status](CONDUCTOR.md). Defer expanded stories and battle rule changes. Private implementation was authorised after the audit.

**Comparison builds**


- [Current private KIS and how to run it](revision/README.md)
- Earlier public guest for comparison: https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/
- Tally, our standard: https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/
- Older KIS, to compare: https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/

**What KIS is**

The introduction to the game. Earth needs children because they imagine things adults miss. The child is given a ship to rebuild. They earn five parts by proving they can fly, protect and repair it with no adults to help. The tasks show Grade 3 foundation skills. Cards and battles with classmates are what my students love most. It must feel like the same game as Tally.

**Keep what works in the class game.** Read [the active carryover checks](ROADMAP.md#keep-the-class-game-working) before changing a feature or describing it in dialogue. Keep practice from the start with the existing standard deck, personal cards after 15 tasks, fitted ship stats and classmate battles. The guest trial still needs battle access. Marc decides the rules.

[Keep room discoveries and their rewards](archive/2026-12-23-keep/README.md). Cargo Load belongs on the floor. Let children figure out what to use and where. Preserve the passage and switch, all 18 original finds and six secret cards. See KIS-12 and KIS-13 before changing rooms.

**Already done. Do not rebuild it.**

- Tally's walking, doors, menu and Bag
- The opening, nine rooms, three hidden places, the people and the optional stories
- All 15 tasks have my approval
- All five groups give cards and a part that goes on the ship
- The Dining Hall painting
- One full rewrite of the words

**The order from here**

1. KIS notes tidied. Keep them up to date.
2. KIS-05, KIS-06, KIS-07 and KIS-09 have development fixes. Check them as I play.
3. All 15 tasks are approved. Keep them in place.
4. [Exploration and rooms](ROADMAP.md#exploration-comes-next). Check the passage, controls, locker and physical cargo. Keep the toast and boot. Pause expanded conversations for now. The trial order is a recommendation.
5. Five parts on the ship, then fly out, with the cards ready for battles.
6. My students try it. Their real play decides what changes.

Paintings for the other rooms can go on beside this. Tell me what to make in Gemini, in batches, as one ZIP in Google Drive with a copy in GitHub.

**Every ship part works like Shield and Engine**

1. Finish a task. The game says "1 of 3 tasks complete" and gives a battle card.
2. After three: congratulations, go and see the instructor.
3. Look at the four versions. Take the standard part or risk the Lucky Draw. Keep the original swirling cards.
4. Walk to the ship and add the part. The ship changes, and the child learns what the part does.

Only Shield has the lesson that improves the Lucky Draw chance.

**For every task, do these steps in this order**

1. Tell me in a few plain lines: why the child is doing it, what they see, what they decide, and what changes in the world. If I asked for changes, start with those.
2. Build or connect it.
3. Check every word a child can see. Try wrong answers, guessing, help, leaving and coming back.
4. Have a fresh player try it with no code, answers or hints. Say it was an AI, not a student.
5. Fix what that player found.
6. Give me a link that opens on my phone, and say where to walk to find the task.
7. **Stop. Wait for me to play it.** Do not start the next task.
8. Write my words on the try list. Only I can mark a task "Marc says OK".

Passing tests does not mean a task is finished. "Continue" from me does not mean I tried it. If I say continue and the task is not marked OK, ask me if I played it.

**Watch for these. They went wrong before.**

- Maths with no reason, like the old "count the boxes" note
- Questions with two right answers
- An activity where the child does not know what to do next, or that it is finished
- Losing cards, progress or the card animation when something is rebuilt
- Calling something done before I tried it
- Doing everything yourself. Use a specialist or a fresh player when it helps, but not eight at once.

**When I bring up a new idea**

Ask me: "Change this now, or save it for later?" Save later ideas in ROADMAP.md, then go back to the task we were on.

**Keep GitHub clear**

For KIS, keep these up to date:

1. checks/kis01/direction/README.md: my decisions, in my words, with the reason. Same day.
2. checks/kis01/ROADMAP.md: done, next, my try list, ideas for later.
3. checks/tally07/REVIEW_LOG.md: problems, with the open ones listed at the top.

Make checks/kis01/CONDUCTOR.md one short page that links to those three. Do not write new handoff files. When something is replaced, move the old one to the archive and fix the links. Delete nothing. Save all work to GitHub, push it, and check it arrived.

**Rules**

- Changes to kis-dev require the agreed scope. The completed F/G audit authorised documentation and evidence only. Later implementation approval covers the private build. Never change the class game, Tally, the older KIS, accounts or real saves.
- The repository is public. No student names, stories about a student, passwords or private links.
- Battle rules are mine. If something is my decision, give me choices and your recommendation.
- Write for children who read at Grade 3 level. Use full sentences, longer stories, jokes and interesting words. Follow [my latest reading guidance](direction/README.md#writing-for-grade-3-readers).
- Talk to me in short, plain messages. I am usually on my phone. Links to Files do not open there.

**When this thread gets long**

Finish the task we are on, update the three pages, and tell me to start a new thread using the updated handoff.

**Earlier decisions to preserve**

I approved Emergency Power with “Ok. It works”. That makes 15 of 15. The ordinary guest is a comparison only.

**F and G · [Dock and Shield Bay follow-up awaiting my play](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/fg/?v=973a4518).** Read my [Dock feedback](direction/README.md#f-and-g--23-december-2026) first. I could see the gap, the scale felt wrong and the discovery fell flat. I authorised this test alone. I approved fixing the pictures and names and adding Earth. After Claude’s report I asked for visual fixes and sensible crew answers. Leave the reading timer alone. Keep secrets optional and well hidden. [Read what went wrong and how to check it](archive/2026-12-23-fg/README.md#dock-and-shield-bay-follow-up). Do not count taps as evidence that a child understood a scene. Use Tally Station for mechanics. Check every changed room by eye and through fresh play. Discuss the original tight stack and single wall crate before making more changes. I questioned the new grouping. Start in the Dock. [Test details](archive/2026-12-23-fg/README.md). I rejected the old Dining Hall version. I pictured several identical crates together or around the room. Eight was an example. Most are ordinary supplies. One slides to reveal a black tunnel entrance in the bottom wall. A different one opens and offers a battle card. It is fine to miss both. Tap each one to discover a different label describing its contents. Only then might a cadet read “FREE SAMPLES”. Every closed crate should offer the same **Push**, **Open**, **Take** and **Leave** buttons in the same order. No special **Shake** button. The label and what happens when you try an action make the crates different. Let the child decide what to try.

Keep the [original crate controls](archive/2026-12-23-crate/README.md) and [my feedback](ROADMAP.md#free-samples) in mind. Do not extend this change to the ordinary guest.

**“Pip is good.” I approved [Pip’s locker](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/locker/?v=aeda1248).** This is a separate test copy. Start in Engine Bay. Pip should recognise a note, photo or open locker found before talking to him. The note should never tell the child what the number opens. See [the current try list](ROADMAP.md#marcs-try-list) and [test details](archive/2026-12-23-locker/README.md). I asked for the [note to himself](archive/2026-12-23-locker/reminder-390.jpg) in the development copy. The Pages link above predates that wording. Keep all 15 maths tasks approved.

Keep the [exploration work](ROADMAP.md#exploration-comes-next), [Free samples](ROADMAP.md#free-samples) and [Tess memory trial](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/tess/?v=bb59f357) separate. Keep the Energy Grid cargo ship question open and check my impression of the drains in the F and G copy. Pause expanded dialogue, launch and battles until I decide. When conversation work resumes, discuss the [proposed process](ROADMAP.md#proposed-conversation-process) before revising Tess.
