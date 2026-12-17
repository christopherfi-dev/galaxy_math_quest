# Tally Station review log

**17 December 2026 | Build 07, illustrated demo | Open for follow-up**

Keep the rescue and the optional Common Room. The demo supports further playtesting. Classroom readiness remains open. No fixes or release decisions are recorded in this first entry.

## How to keep this log current

Use this file on `codex/tally-build-07` as the working record. Read it before starting Tally work. At the end of a review, add evidence here even if no game files changed. Reuse an existing ID when a finding recurs. Give each new finding the next TLY number. Preserve prior observations when a later build changes the result.

For each update record date, reviewer, build, route or fixture, expected and observed behavior, evidence, status and next owner. Link the fixing commit when available. Mark **fixed, awaiting retest** until a separate check on the named build passes. Record the retest and device before closing. Keep proposals and unresolved design decisions separate from defects. Use synthetic account data only.

If another reviewer is already investigating an item, add their findings to the same ID. The conductor should refresh the dated Drive summary after material changes. Carry this log forward when the integration branch changes.

## 17 December baseline

- [Development client at 4d373369](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html) on `codex/tally-build-07`. The [test instructions](README.md) and [asset list](Tally-art.md) live beside this file.
- [Pages demo at 95bc81cc](https://github.com/christopherfi-dev/galaxy_math_quest/commit/95bc81cc824801ec857b026e2d5e12f69a5d9ab9). That publication changed the standalone HTML and 47 demo art files. The class game, integrated preview and server were outside that publication.
- The review supplied by the project owner covered both versions. The conductor's new checks used the development client, Git blob `42c598ea6c2a348662f669677b69e2afe41256ba`, in local Chromium with touch emulation and generated saves. No physical iPad or live account was used.

## Open work

| ID | Finding | Evidence and status | Next owner |
| --- | --- | --- | --- |
| TLY-01 | A negative difference can pass the crew graph | Reproduced. Fix first. | Maths and game systems |
| TLY-02 | A pilot report can precede the warning | Reproduced. Correct the evidence check. | Story and game systems |
| TLY-03 | The opening gives the reason for investigating old arrivals late | Design review. Test both discovery orders. | Narrative and player experience |
| TLY-04 | Nok speaks remotely while seated at the table | Reproduced after rescue. | Dialogue and game systems |
| TLY-05 | The word “scoreboard” leads away from the maths | Reproduced in the Common Room. | Player experience |
| TLY-06 | A paid rematch can start without disclosing its cost | Reproduced with a prior Nok game. | Battle systems |
| TLY-07 | Connected class play and class scores | Integration pending. Local fallback works. | Integration and device testing |
| TLY-08 | Compatibility, saves and earlier integration findings | Prior audit. Recheck on target build. | Integration |
| TLY-09 | Optional work after rescue | Design proposal. Keep optional pending playtest. | Player experience |
| TLY-10 | Shared code and diverging copies | Maintenance risk. Scope changes carefully. | Conductor and game systems |

## Reproductions and acceptance checks

### TLY-01 | Validate the whole response

With seed 1, the old score sheet shows Teo winning by 4. Select Teo, fill the answer field with `-4` and tap Tell the Chief. The game records J15 as complete. [The handler](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13660-L13667) removes non-digits before comparing. This finding concerns validation. It does not establish which keys a particular iPad keyboard offers.

Reject malformed input before comparison and keep retry possible. Test the correct winner with 4, -4, +4, 4., x4, blank and a wrong positive count. Test a wrong winner with 4. Use actual field limits as well as direct validation tests. An invalid entry must leave progress and rewards unchanged. Check paste, keyboard and touch entry.

Review related parsing in the Handbook, Galley, seedlings, packing and fuel. Their constraints differ. For example, 2,000 sampled Galley differences were 150, 200, 250 or 300 and the input holds three characters. The same signed entry was not demonstrated there. Avoid a global replacement across unrelated tasks.

### TLY-02 | Let the cadet report only discovered facts

Fresh Docking Bay → visitors’ book → Look at the back pages → Close the book → Call Control → Report what I found → The pilot felt a pull. Control accepts it with no completed jobs. The note only promises a return and advises checking the radio.

Check [tBook](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L10974-L10979), [tCallChoices](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L11017-L11034) and [tReport07](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13625-L13632). The note flag or the shuttle log can enable the report. Neither establishes what the supply pilot felt. Test the note alone, Hangar first, the real warning, a relevant conversation with Nok, interrupted dialogue and a reload. Keep the theory option distinct. Ensure the valid report remains reachable.

### TLY-03 | Give the old log a reason to matter

The crew left six days ago to investigate a signal. The later pull displaced the shuttle. Ravi sent the later picture. The identity of the original sender, the cause of the pull and any connection remain unresolved. The station power failure explains the separate loss of station contact.

On the book-first route, the graph opens a pilot’s message. Control then identifies the shared route. On the Hangar-first route, the log already gives a reason to ask whether other ships felt a pull. Review [the first prompt](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L12512-L12521), [the warning](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L12542-L12546) and [the archive](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L20121-L20130). Establish the reason to look back without giving away the answer. A count establishes traffic, not its cause.

| Seed | First month without visits | Previous month and count | Message marked due |
| --- | --- | --- | --- |
| 3 | April | March, 2 | April |
| 1 | May | April, 4 | May |
| 2 | June | May, 8 | June |

All three were checked with generated answers. Ask an unaided child what they are trying to discover before naming the pilot or the route. Check the one-stamp-for-two-visits key and the distinction between the last landing and the missed return.

### TLY-04 | Put Nok where the story says she is

After rescue, open Old score sheet with all three cards and place them. [The dialogue](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13637-L13667) says Nok calls from Food Storage, displays her on the screen and has her laugh remotely. Check the invitation, question, artwork, feedback and result. Preserve the appropriate recording before contact and a live call when remote. Use the in-room version after reunion. Retest a save that straddles the rescue.

### TLY-05 | Distinguish a graph from class results

With the crew home, [the command handler](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L20212-L20227) sends “scoreboard” to standings. Offline, it opens Your games. The maths objective still asks for the crew’s scoreboard and the table calls it Old score sheet. Proposed labels are Crew Picture Graph and Class Leaderboard. Test labels, typed aliases, touch targets, hints and return paths. If the older word remains ambiguous, offer a choice.

### TLY-06 | Explain the cost before starting

In a generated post-rescue state with one prior Nok game, complete J15 and choose Play cards with Nok. [The direct invitation](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13666-L13673) bypasses [the priced offer](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13508-L13535). The simulated completed match reduced the available allowance from 7 to 6. The missing notice is the defect. The deduction follows the existing rule.

Show the cost before committing on every path. Verify a free first game, paid rematch, no allowance, cancellation and a resumed game. Count a paid result once on completion. Preserve one Engine Core.

### TLY-07 | Verify class integration separately

Local Play a classmate explains that a connected class is required and offers the crew. Local scores show the player’s own games. The [class controls](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13577-L13612) have an offline state. Server changes belong to the development branch. A live class deployment was not verified.

Test on a private server with two disposable accounts and two physical school iPads. Check ordinary eligibility, names and visibility settings, invitation, interruption, reconnect, both clients agreeing on one result, separate crew and classmate wins, and response time with representative history. Compare the client, PHP and standalone JavaScript battle counts. Keep student data out of this log.

### TLY-08 | Carry forward the integration audit

The earlier Tally-Integration-Audit.md identified old-device syntax, map dialogs, Object.hasOwn, WebP fallback, asset paths, teacher settings, save keys, forced Docking Bay starts, hints and “What’s in my bag”. Retest against the actual integration target. Preserve existing location and earned progress across worlds. Retain regression checks for furniture recovery, dropped items, tallies, Bag, Ravi’s card, telescope and radio practice. Do not copy the standalone HTML into either class entry point.

### TLY-09 | Observe optional exploration

The greenhouse extension and crew graph can remain unfinished at rescue. That is compatible with an optional adventure. Observe whether children can find unfinished work when they choose to return. Try a quiet reminder only if needed. Keep the rescue reward independent of these activities.

### TLY-10 | Limit regressions across versions

The client contains roughly 20,400 lines alongside shared systems. File length alone does not justify a rewrite. Record the source revision for each change, test linked states and check what differs between demo, preview and class. Keep one integration owner. Use the existing immutable commits as checkpoints.

## What the supplied Codex review reported

The reviewer reported passing 16 rooms, 48 exits, 775 routes, 200 non-exit interactions, 39 placement targets, 51 older placement records, 48 inventory names, 2,000 generated maths scenarios, two scripted rescues, conversations, all four crew opponents, older card saves and simulated multiplayer. The review reported a single Engine Core. Preserve the seven rescue paintings, replay, remembered conversations and optional table return.

Those were scripted checks using Chromium, generated answers and simulated states. This entry does not claim a new rerun of that entire suite. A separate hands-on visual pass, physical school hardware and an unaided child playthrough remain outstanding. The follow-up investigation mentioned on 17 December has no supplied result yet. Append it to the relevant IDs when available.

## Change history

17 December 2026 — Initial register. The conductor reproduced TLY-01, TLY-02 and TLY-04 through TLY-06, checked the three TLY-03 month variants and verified the TLY-07 offline behavior. For the Common Room tests, start with [the generated post-rescue fixture](table-tests/after.json), place the cadet in the Common Room, supply the three cards and use seed 1. The paid path also sets one prior game with Nok. The match used automated turns. No gameplay or server changes accompanied this entry.
