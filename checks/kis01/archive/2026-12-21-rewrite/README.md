# What will the cadet do next?

[Play KIS development](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/) · [KIS 07 comparison](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Tally Station](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) · [Roadmap](../../ROADMAP.md)

**21 December 2026 · Grade 3 writing pass · KIS-01 and KIS-03 stay open.** Start with the [previous review of visible text](../2026-12-21-text-review/README.md) and [moon clue and Launch Bay changes](../2026-12-21-range/README.md). The earlier 1,173 judgements concern an older game, overlapping wordings and some unused material. The six [assignments](assignment.md) below used them to revise the working game. This release does not close every entry.

## A prediction that changed the game

A [fresh visitor](visit/observations.md) used only screenshots and taps at 1024 × 768. After Skip and naming Quiet Dragonfly, the visitor predicted six tasks to earn two parts. Correct. At the dock, “The other courses are for practice” made Survey sound as if it could never count. That would make someone looking for an engine walk past the very room they needed.

The revised dock names both Engine Bay and Survey. Jo can name the jobs. At the stars, the cadet reads “Pip needs to know exactly how much water cools the engine. All 3 flights together count as 1 Engine task.” The flight asks for just enough water to land with none left. A pilot who adds correctly but chooses a route costing 46 drops with only 40 aboard [gets credit for the calculation in the reply](visit/26.jpg) and can switch routes. Counting drops affects the trip. The three lamps track flights. Only the third exact landing advances the Engine Core by one task.

The first visitor also mistook a delay for a possible voice control. The short pause now says “Get ready…” and the audio control retains “Read to me”. The first card no longer mentions unexplained waiting cards. [The wide phone view](final/layout/naming-844.jpg) keeps both Later and the option to see more names in sight. The visitor played [the first draft](first.html). The revised copy still needs a first reading by a child.

## What changed in the station

| Place | What the child can find out or decide | Specialist notes and checks |
|---|---|---|
| Arrival Dock, Dining Hall and hidden rooms | The [paper](final/boxes/390-note.jpg) and [locker](final/boxes/390-code.jpg) share a moon. The locker keeps the code secret. A pilot can ask Jo about her first ship, choose whether to share mustard, and set a camera timer so Bea can join the picture. Conversations distinguish the old photo, the new one and the person who took each. A tied magnet has a visible blue string. | [Conversation](story.md) · [Story branches](final/story.log) · [Return visits](final/talk.log) |
| Survey and Navigation | Pilot decisions include selecting a route, counting star costs, checking crate weights and finding the last sighting. Scout remains missing. Sal remembers the latest question. One water sample cannot tell us the whole island is safe. | [Quest](nav.md) · [Four focused checks](final/nav.log) |
| Engine, Launch and Weapons | The plug panel and heat scan point to the ship’s needs. In Launch Bay hit only odd targets. [Let every ship pass](final/range/390-no-shot.jpg) when all are even. In Weapons Bay each rack pair represents two shots. The separate target wall powers the model. An even total lets both cannons get equal shares. | [Maths](weapons.md) · [Both visit orders](final/weapons.log) · [Safety test and replay](final/range.log) |
| Power | Landing lights guide pilots. The first row responds to wiring a number. The robots help call Earth. Lamp Bot’s tray already has power, so the display separates what is there from the batteries to add. | [Maths](power.md) · [Panels and speech text](final/power.log) |
| Shield and Shuttle 3 | The cadet can try a repair plan, compare sections, practise sharing or return to the first plan. Feedback now works when two rows tie and a third differs. The second grid is extra practice. | [Maths](shield.md) · [Positions, old saves and drafts](final/shield.log) |
| Ship and card book | Compare equipment before committing. Later leaves the choice open. After choosing, the part is saved for the ship. Go back to the Arrival Dock to add it. Rae’s optional lesson improves just one Shield draw to four gold cards in ten. Six other outcomes remain. All 95 card faces were checked. 52 descriptions changed. The card spin and battle rules are unchanged. | [Systems](cards.md) · [Card check](final/cards.log) · [Shield choices](final/layout/choose-Shield-390.jpg) |

Every course task earns one starter card. Three tasks earn the part. Only Engine and Shield award parts today. Secrets are optional. Cargo can still open the lift. The other courses have no ship-part award yet. No changes to the classroom game, Tally or KIS 07.

## Evidence and limits

- [First integrated build](first.html) · [Original screen-only visit and predictions](visit/observations.md) · [Touch script](visit/play.py) · [Five displays and Cargo gate](walk/exhibits.log) · [Full Shield journey](walk/qualify.log). The first phone Engine walk [stalled](walk/engine.log). The Survey briefing had become two pages. The test was trying to press a choice on the second page.
- [Second build](qa/second.html) · [Engine Bay first, draw and installation](qa/engine.log) · [Water question and reload](qa/cast.log). The brief fit on one page. A [failed photo assertion](qa/talk/failure.jpg) looked in the ordinary text box while the camera was visible in the illustrated dialogue. The test now reads the active panel. The [wide naming screenshot](qa/layout/naming-844.jpg) showed the lower choices were easy to miss.
- [Release guest](KIS-Cadet.html) · [Survey first, Standard and installation](final/engine.log) · [Locker in the other order](final/boxes.log) · [Photo, radio and moon card](final/talk.log) · [Moving targets](final/range.log) · [Layout probe](final/layout.log). These are scripted journeys and targeted checks. The conversation test seeds some prior events. The layout probe opens both reward screens in memory. The module probes use fixtures and speech text before playback.
- On a real iPad, ask the pupil to say what will happen before they tap. Can they explain why the moon matters, whether one flight earns a task, what pairing shots did and where their new part went? Watch whether they wait when all the ships are friendly. Let them leave and return without help. Record the action and explanation separately.
- Check VoiceOver, natural pronunciation and screen rotation on hardware. Keyboard-only plotting for Scout, full history of Survey attempts and a 320 × 568 sharing mat that still scrolls are open. The Shield comparison has 2 px of vertical overflow at 844 × 390. The measured buttons fit. Classroom accounts, cross-device saves and peer battles were outside this guest trial.

## Development release

[Source d8fd798](https://github.com/christopherfi-dev/galaxy_math_quest/commit/d8fd79843e7c405df8968775a0d93d783c18aeab) · [Pages 4312f81](https://github.com/christopherfi-dev/galaxy_math_quest/commit/4312f81463b690b3b12f9ada8d3a97e5325c3f1a) · [Matching rebuild](rebuild.log) · [Publish record](publish.log) · [Served bytes](pages.log) · [Public touch check](public.log) · [Live dock](pages-dock.jpg) · [Live My Ship](pages-ship.jpg)

Only `docs/kis-dev/index.html` changed on the Pages branch. For a matching rebuild, use the game source at d8fd798 and [rebuild.py](rebuild.py) from this record. It extracts the pinned Tally client from Git and the necessary images from the earlier archive. It compares the full export byte for byte. Keep that history available. To repeat the release walks with Chromium and Python Playwright from `checks/kis01/connected` run the commands below. Write new evidence to an empty folder.

```bash
evidence=../archive/2026-12-21-rewrite
guest=$evidence/KIS-Cadet.html
python3 -B check.py "$guest" engine --width 1024 --standard
python3 -B check.py "$guest" cannons --width 390
python3 -B check.py "$guest" boxes --width 390
python3 -B conversations_test.py "$guest" --width 390
python3 -B "$evidence"/layout_check.py "$guest" /tmp/kis-layout-review
```

The [priorities](../../ROADMAP.md) still put a pupil’s prediction ahead of a new reward. Decide whether seeing an example on the target wall should lead to a fresh independent attempt before Weapons can be earned. Protect working saves and the child’s freedom to walk away.
