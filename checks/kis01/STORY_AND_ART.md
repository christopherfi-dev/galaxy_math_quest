# What can we paint at KIS?

**Current Gemini trial · 21 December 2026.** [Five new ships on magenta and one bright Dining Hall](archive/2026-12-21-gemini/README.md) · [ZIP](archive/2026-12-21-gemini/KIS-Gemini-First-Test.zip). Use the two requests here first. These replace the earlier four-ship comparison and room references for this test. Await original results. No gameplay change.

20 December 2026 · [World design process](../../WORLD_DESIGN.md) · [Shared mechanics](../../WORLD_MECHANICS.md) · [Current handoff](TAKEOVER.md) · [Room brief](discoveries/gemini/dining/01-Dining-Hall.txt) · [Gemini ZIP](archive/2026-12-20-dining-art/KIS-Dining-Hall-Gemini.zip)

**Recommendation for Marc.** Try one empty Dining Hall. Use it to find out whether the Tally walk still feels right in a painting designed for KIS. No art has been sent to Gemini, selected or placed in the build. Character production and the rest of the backgrounds stay on hold. This recommendation gives no permission to publish.

## What we carry forward

- [Start at KIS](connected/CADET_DAY.md). Earth in 2028, Project Second Home, flight school and the five galaxies give the trip a purpose. Choose one of eight cadets. Jo flies the shuttle. The orange ship waiting at the dock belongs to the player. Offer names and Later, preserve Skip, and keep identity when changing worlds.
- [Preparing to leave](STATION_DESIGN.md). The cadet explores the station, learns five ship systems and decides when to leave for Voltara. The 15 jobs are a trial set. Preserve the cargo gate, teacher choices, physical alternatives, rewards, separate choice to add equipment and departure warning. The private practice screens do not certify readiness. Full graduation remains an integration task.
- [Scout is missing](navigation/signal/README.md). Monthly photos help locate the last sighting. The final photo shows a huge alien ship approaching. Keep the cause, occupants and possible later search open. Keep the later Tally mystery intact.
- Preserve the player's right to walk past people, ask other questions, refuse things and come back. No compulsory breakfast, card hunt, lucky draw or secret passage. A hidden route should reward someone who notices it.

## The optional stories have their own record

[The fourth mug, Kit’s sandwich, Jo’s card and both secret routes](discoveries/STORY_THREADS.md) are part of the working design. Read these before generating a character, room, prop or photograph. Preserve the discoveries even if dialogue, art or blocking changes. The original story makes Bea the photographer. The new cadet can invite her into the picture. The Trophy Room and the Old Store are distinct places with independent ways in.

## Where we are in the process

| Stage | Evidence and next decision |
|---|---|
| Give the room a life | [Day in words](DAY_AT_KIS.md), [object stories](discoveries/README.md), [current crew](connected/crew.js) and a connected nine-room public route. Treat daily routines and optional plots as trials. |
| Make the maths do a job | [15 activities](STATION_DESIGN.md#the-15-activities) are playable in the guest. [Cargo Load](navigation/cargo/README.md) illustrates a gap between completing a job and showing reasoning. Keep the Dining Hall free of a required quiz. |
| Watch a fresh player | The [earlier independent AI walk](crew-mess/walk/RETEST.md) used a borrowed room. That player noticed the parcel and returned for the same mug. The [current route](archive/2026-12-20-cargo-lift/evidence/before.log) used a script. A fresh pupil has yet to test the current walk on an iPad. |
| Prepare one art test | [Phone brief](archive/2026-12-20-dining-art/KIS-Dining-Hall-Brief.html) and [ZIP](archive/2026-12-20-dining-art/KIS-Dining-Hall-Gemini.zip) at 9af661b. Use this pack first. The earlier Crew Mess pack remains as history. |
| Integrate and compare | Waiting for a painting. The [204 matching movement samples](mechanics/README.md) were in the shared starter. They cannot establish where a child expects a painted sill, counter or door in this room. |

## Dining Hall room record

[<img src="archive/2026-12-20-dining-art/walk/1024-mess.jpg" width="390" alt="Current walk with two cadets, Bea, mugs and the island picture on the right">](archive/2026-12-20-dining-art/walk/1024-mess.jpg)
[<img src="archive/2026-12-20-dining-art/references/01-Floor.png" width="390" alt="Empty guide with left, right and lower exits">](archive/2026-12-20-dining-art/references/01-Floor.png)

For this test use the [connected layout](connected/layout.js) at 60b476b. The earlier [borrowed painting](crew-mess/walk/dining-hall.jpg) puts the photo on the other side. Dining Hall is the player-facing name. Keep the internal ID `mess` so the save still works.

| What to check | Room decision for this test |
|---|---|
| Arrival and routes | From Arrival Dock a child can walk straight through to Engine Bay on the left or Survey on the right. The lower gap returns to Arrival. Keep the back wall closed. Both cadets need passing space. |
| People | Bea serves breakfast. The other cadet has lost a boot. Let a hurried pilot pass both, and let a curious pilot ask questions, choose a mug and revisit it. |
| Objects | Keep the fridge, jar, Bea, parcel or personal mug, group of mugs and loose island photo separate from the painting. The serving counter and shelf need separate layers to test feet and edges. Keep food, marks, lettering and all hints out of the painting. |
| Choice and memory | “You see a jar of mustard. Do you want to take it?” Refuse and return. Then take it and check the Bag. Kit can be met first or later. On reload the chosen mug should persist and the jar should be in one place. Keep the optional string, magnet, steel key and lost card story independent of the launch. |
| Purpose | A breakfast stop with a route choice and clues for later. No credit or required maths job. The route must still work with an empty Bag. |

All positions are in the existing 2000 × 1125 room. These guide the integration test. Do not ask the artist to draw boxes or labels.

| Position | Current footprint or opening | Cadet's feet |
|---|---|---|
| Left exit | (94,244) to (378,736) | (442,650) |
| Right exit | (1622,244) to (1906,736) | (1558,650) |
| Dock exit | (808,903) to (1192,1125) | (1000,975) |
| Fridge | (396,114) to (591,445) | (585,555) |
| Bea | (624,152) to (816,431) | (702,552) |
| Parcel or mug | (867,273) to (1021,428) | (1080,554) |
| Mug shelf | (1049,196) to (1372,431) | (1230,540) |
| Island photo | (1406,185) to (1583,383) | (1450,545) |

### When a painting comes back

Save the original, prompt, references and decision in the repository. Overlay the current floor, sill cues, cadets and props before changing collision. Look at the room with no labels. Compare both zoom levels and both tablet orientations with Tally. Test low taps on the sill, passing a second cadet, turning back mid-walk and the view after a refusal and reload. Check for a floating parcel, a fridge door covering the exit, feet going into the counter or a new apparent doorway. If any appear, adjust this one trial and repeat. A painted room that feels wrong stays a draft.

If the route reads well, try Bea facing forward at game size. Then test the fridge and a changed mug. Only after that request the other three standing directions, walking frames and work poses. Match the first accepted face. Keep four standing views distinct from walking frames.

## Questions before spending more art time

1. **Who is Pip?** [The day story](DAY_AT_KIS.md) calls Pip a mechanic. [Engine Bay](connected/crew.js) gives Pip a cadet appearance and a tin of bolts. [The lamp robot](power/swap/model.js) and [emergency batteries](power/air/panel.js) also use Pip. My recommendation is to keep Pip as the mechanic in Engine Bay and give the lamp robot its own name in both jobs. Confirm the identity before drawing either. No renaming in this pass.
2. **How will the pictures fit together?** Keep Jo, Pip and Nia in the old picture. Bea took it. The new one includes all three, Bea and the cadet. Jo’s star, Bea’s dots, two chairs and the pot must match across pictures. Keep the four old mugs separate from the cadet’s new one. Test whether the same chairs and pot on the moon card let a player recognise Jo’s favourite without a label. Keep these changing details separate from the painting.
3. **Which details affect future art?** Before opening illustrations, settle Jo’s appearance and match the dock ship in every frame. Before another room, settle its exits, foot positions, foreground masks and visible changes. Before departure art, review the equipment choice and actual departure together. Exact lines, hint timing, generated numbers and future mysteries can still evolve.

### Rebuild the brief

From `checks/kis01`, the [cargo comparison route](navigation/cargo/README.md) exports the empty room SVG from the pinned guest. The guide is a rendering of the game's own geometry. The three painting references come from the prior project pack. The phone brief makes no external requests. [Screen checks](archive/2026-12-20-dining-art/walk/check.log) include the manual copy fallback.

```sh
d=archive/2026-12-20-dining-art
out=$(mktemp -d)
python3 -B discoveries/gemini/dining/pack.py "$d/walk/dining-shell.svg" "$out"
python3 -B discoveries/gemini/dining/brief.py "$out/KIS-Dining-Hall-Gemini.zip" "$out/brief.html"
python3 -B discoveries/gemini/dining/check.py "$out/brief.html" "$out"
```
