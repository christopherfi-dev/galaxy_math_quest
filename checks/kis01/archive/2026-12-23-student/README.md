# How students find their cards and start a battle

23 December 2026 · [Project rules](../../../../README.md#keep-what-students-already-use) · [Outstanding work](../../ROADMAP.md#keep-the-class-game-working)

**The card book works in both versions.** The student game makes it easier to find on iPad. The guest also loses both ways to start a practice battle.

## My cards

| Student game immediately after collecting | F/G immediately after collecting |
|---|---|
| [![My cards and red dot beside My ship](frames/student-1180-station.jpg)](frames/student-1180-station.jpg) | [![The room with a closed menu at lower right](frames/fg-1180-station.jpg)](frames/fg-1180-station.jpg) |

**Student.** Tap **My cards** beside **My ship**. A little red dot appears there when a card arrives. Tap **Open my card book**, then the card. It tells you what it does and how you got it.

**F/G.** Tap ☰ first. This reveals [the same button and dot](frames/fg-1180-more.jpg). The closed menu gives no sign that a card is waiting inside.

| Step | Student | F/G |
|---|---|---|
| Add to my cards | [Award](frames/student-1180-award.jpg) | [Award](frames/fg-1180-award.jpg) |
| Preview and book button | [Summary](frames/student-1180-summary.jpg) | [Summary](frames/fg-1180-summary.jpg) |
| Owned cards first in each group | [Book](frames/student-1180-book.jpg) | [Book](frames/fg-1180-book.jpg) |
| Card, effect and reason earned | [Detail](frames/student-1180-detail.jpg) | [Detail](frames/fg-1180-detail.jpg) |
| Portrait tablet after collection | [Visible button](frames/student-768-station.jpg) | [Hidden](frames/fg-768-station.jpg) · [After ☰](frames/fg-768-more.jpg) |
| Phone after collection | [Below the fold on first visit](frames/student-390-station.jpg) | [Hidden](frames/fg-390-station.jpg) · [After ☰](frames/fg-390-more.jpg) |

**Correction to my first recommendation.** One fresh AI player looked in the Bag. Another tapped a preview. The small previews are display-only in both versions. Tapping the actual card in the book worked in both, even after reload. The two visits do not show that Marc’s students struggle with the book. I withdraw the suggestion to make previews into buttons. Preserve the visible entry and dot as the first priority. Check phone reach separately.

## Launch Bay

| Student game | F/G trial |
|---|---|
| [![Launch console and training screen side by side](frames/student-launch.jpg)](frames/student-launch.jpg) | [![Launch Bay without the battle training screen](frames/fg-launch.jpg)](frames/fg-launch.jpg) |

The student game has **two different controls in the same room**. The console handles the flight. The smaller training screen to its right opens battles. Typing `battle` walks the cadet there too. I tried both entries.

- **Computer.** The [practice deck](frames/student-training.jpg) is ready at zero tasks and zero cards. I started a game, saw a [hand of five](frames/student-practice.jpg) from the standard 20-card deck and still owned zero. The beginner had three battles left at the start.
- **Classmates.** With a simulated connection the same panel offers [Battle a classmate](frames/student-connected.jpg). Choose an available cadet in the battle room. [Two beginners can practise](frames/student-beginners.jpg). When at least one qualifies there is also a [friendly choice](frames/student-mixed.jpg). A cadet without a finished ship uses the practice setup. The [server checks](https://github.com/christopherfi-dev/galaxy_math_quest/blob/973a4518a321164053a1dd65be8b3d02d05326f5/engines/gmq-world/server/api/gmq-world-live.php#L157-L234) cover who is present, qualification and available battles.
- **F/G.** Visited from Navigation. The radio, chart desk and coding activity are there. None opens battle practice. Typing `battle` in Launch Bay gave [“Which thing? Tap it in the room.”](frames/fg-command.jpg). The presence of battle code in the file cannot establish access. Preserve the working ways in alongside the other room activities.

Keep the [personal deck at 15 tasks and existing shared count](../../../tally07/REVIEW_LOG.md#kis-11--keep-the-existing-battles). Computer battles count on completion and can be resumed. A live match uses one battle from each cadet when made. Practice cards stay separate from owned cards. This comparison changes no rule.

## Check details

The current GitHub publication branch pointed to [973a4518](https://github.com/christopherfi-dev/galaxy_math_quest/commit/973a4518a321164053a1dd65be8b3d02d05326f5). Direct access to the class URL was blocked by HTTP 403 in this environment. Tested its [class client, version 147.6](https://github.com/christopherfi-dev/galaxy_math_quest/blob/973a4518a321164053a1dd65be8b3d02d05326f5/docs/index.html#L2370-L2378) and the [F/G file](https://github.com/christopherfi-dev/galaxy_math_quest/blob/973a4518a321164053a1dd65be8b3d02d05326f5/docs/kis-dev/fg/index.html) from that revision. The repository’s [packaging script](https://github.com/christopherfi-dev/galaxy_math_quest/blob/973a4518a321164053a1dd65be8b3d02d05326f5/engines/gmq-world/build_test_folder.sh#L3-L7) identifies docs/index.html as the class copy. The [older test ZIP](package.log) contains version 124.21. Do not use it as a substitute for the current class client.

[Student results](student.log) · [F/G results](fg.log) · [Computer](battle.log) · [Simulated room](room.log) · [Trial command](launch.log) · [All captures](frames/)

Isolated Chromium touch contexts at 1180 × 820, 768 × 1024 and 390 × 760. Measured the button centre before any automatic scrolling. On first phone view the student button sat below the screen and the test driver scrolled to it. Both tablet views showed it immediately. Each client received the same synthetic Pebble Popper award through its existing reveal. For actual play see [the F/G visits](../2026-12-23-fg-audit/PLAYERS.md). For the classmate panel the test supplied invented room data locally and stopped at the choices. No calls to the class server, logins, invitations, pupil data or real devices. The deployed site, real connections, match completion, disconnect and return still need separate verification with authorised test data.

To repeat with Python Playwright and Chromium, use a checkout containing the publication commit. From this directory, point the commands at that checkout. Output goes to a fresh scratch directory.

```bash
out=$(mktemp -d)
for test in student fg battle room launch; do
    python3 -B compare.py /path/to/publication "$test" --out "$out" || exit 1
done
python3 -B package_check.py /path/to/publication
```
