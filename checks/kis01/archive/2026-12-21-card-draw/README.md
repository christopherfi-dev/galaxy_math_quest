# The cards the children recognised

21 December 2026 · [First restored build at 0f0fb13](https://github.com/christopherfi-dev/galaxy_math_quest/commit/0f0fb1316acd61b15b7b869e7ddc358ee4d91e2a) · [File hashes](files.tsv) · [Previous Shield trial](../2026-12-21-shield/README.md)

Marc said the children love battling each other. That is why the card ceremony matters. The earlier practice replaced a familiar event with a static result. It also put 20% above the pictures while the child was looking down at the answer. A player could miss the one idea the activity was meant to teach.

Use [First Day](KIS-First-Day-Shield.html) for a new cadet, [Station](KIS-Shield.html) for an independent save with the same opening, or [practice](Coach-Rae.html) to meet Rae immediately. Serve each file at the corresponding owner route. The two station saves and the practice save remain separate. Only practice has New practice, available after leaving the conversation. A pilot can return to their saved part in the station. They cannot reset a draw there.

## Give the example its own turn

| Count cards | Read the example | Change the cards and answer |
|---|---|---|
| [<img width="210" src="evidence/practice/390-lesson.jpg" alt="Two rows of cards and a fraction to fill in">](evidence/practice/390-lesson.jpg) | [<img width="210" src="evidence/practice/390-example.jpg" alt="Two out of ten equals twenty percent with the two gold cards still visible">](evidence/practice/390-example.jpg) | [<img width="210" src="evidence/practice/390-percent.jpg" alt="The same example immediately above the new percent box">](evidence/practice/390-percent.jpg) |

A student counts two gold cards out of ten. Keep the original two stars on screen when the equation appears. Let the child press **Turn 2 red cards gold**. The red cards flip in place. The example stays beside the answer. A correct percentage changes one real Shield draw. Going back before that leaves the ordinary choice intact.

| First Shield draw | Red | Green | Blue | Gold |
|---|---:|---:|---:|---:|
| Original ten chances | 2 | 4 | 2 | 2 |
| After the challenge | 0 | 4 | 2 | 4 |

The ten little cards represent equally likely outcomes. The four moving card backs belong to the familiar reveal. The child has already committed to one draw. The four pictures earlier in the conversation are previews. The result is saved before the animation. Four of ten win Nova. Six of ten give a different shield. In this example the weakest possibility is now Standard. Taking Standard directly is always available. The boost is single use and belongs to Shield only. Preserve the original bag rules when more parts are available, including the two-gold limit and the separate fifth-part guarantee after four unsuccessful draws. A bag with no red or no gold has no bonus lesson.

## Keep the original reveal

We compared the public [KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) file with the [pinned source](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L4579-L4631). Both had SHA-256 `0eec85754d46751289f92e4285f1f41e05682bd2fa62efe5ac5100673119e33a`. The verified Tally client carries the same art, cards, timing and frame calculations. The [packer](../../connected/draw.py) takes those sections directly from the client. The [host](../../connected/draw.js) supplies the stage and a saved result. The four backs spin for 2.4 seconds. Three leave, one drops and turns over. Gold alone triggers the large pulsing LUCKY DRAW! and rainbow burst. Ordinary draws keep their own colours. Sound follows the station setting. A resumed draw and reduced motion show a still result. Standard skips the orbit.

| Controlled frame | Orbit | Flip | Gold |
|---|---|---|---|
| KIS 07 | ![Release orbit](evidence/motion/release-680.png) | ![Release flip](evidence/motion/release-3520.png) | ![Release gold](evidence/motion/release-3920.png) |
| Restored | ![Guest orbit](evidence/motion/restored-680.png) | ![Guest flip](evidence/motion/restored-3520.png) | ![Guest gold](evidence/motion/restored-3920.png) |

[Comparison](evidence/motion.log) used identical clocks, stages and particle randomness in isolated animation tests. The test hides result controls for that comparison. The real [station reveal](evidence/reload/1024-reveal.jpg) shows the chosen part with HP, AP, Later and Add to my ship. Only adding changes the hull. In [the original battle code](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L9968-L9973), the five installed parts define the ship. The deck is separate. Installing the Shield grants no extra battle card. The [tests](evidence/units.log) check all ten positions, both before and after the bonus, with four other Standard parts in a disposable fixture. The guest still has one real equipment handoff. No live battle was started.

## Repeat the checks

From `checks/kis01` with the pinned commit available, use the [previous build instructions](../2026-12-21-shield/README.md) for the three exporters. Use this folder for the new outputs. The code below checks the archived files without writing into them.

```sh
d=archive/2026-12-21-card-draw
out=$(mktemp -d)
git show 048902c80877b107cdb98a1eea1c03495ba662db:docs/kis-demo/index.html > "$out/kis.html"
python3 -B archive/verify.py
python3 -B connected/draw_check.py "$out/kis.html" "$d/Coach-Rae.html" "$out/motion"
python3 -B connected/coach_test.py "$d/Coach-Rae.html" --out "$out/practice"
python3 -B connected/check.py "$d/KIS-First-Day-Shield.html" qualify --width 1024 --out "$out/reload"
node --test ../../mechanics/world.test.js connected/*.test.js
```

The [integrated trip](evidence/reload.log) used real movement and known answers. The [practice check](evidence/practice.log) covered four touch layouts. The [lesson specialist's seven layouts](evidence/teacher/results.txt) and [81 card combinations](evidence/teacher/allbags.log) used a mock panel. Its blank portrait is confined to that fixture. Scripted results cannot tell us whether pupils attend to the example or understand why their chances improved.


## What a new player saw

One [independent AI visitor](evidence/visitor/observations.md) was asked to see whether they could improve their chances. They had screenshots and taps, no source, route or numerical answers. They marked the two stars, explained the move from 20% to 40% and said six cards could still give a different shield. The visitor chose the draw because red was gone. They won Nova and identified its 50 HP and 10 AP in card battles. A single outcome tells us nothing about the distribution.

Their first attempt to enter 2 then 10 put 21 into Gold. They also briefly read the old percentage as describing the changed cards. In the updated trial, entering a single gold digit advances to Total because the lesson is offered only when at least one card is red and one gold. Backspace from an empty Total returns to Gold. Each box remains directly editable. A visible Before label identifies the earlier example. [The first build](before-feedback) and [the visitor’s evidence](evidence/visitor) preserve the conditions before those changes. The updated version was checked by script. No pupil or physical iPad result is claimed.

Next, observe a player from the opening. Without telling them where to go, see whether they find Rae, understand why the new shield matters when playing a friend, and can explain why Nova is still uncertain. Check the question again with a pupil whose draw gives green or blue.
