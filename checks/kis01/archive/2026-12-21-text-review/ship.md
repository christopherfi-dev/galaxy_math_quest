# Opening, missions, displays, battle cards and rewards

[Review guide](README.md) · [Original decisions](ship.tsv) · Archived guest before revisions. Each entry covers one phrase or a group with the same judgement. The last line is a proposal when supplied.

### 1 · Opening and Change my cadet

> KIS Station / Galaxy Math Quest · KIS Station

**Keep** · clear · useful · [opening.js 40,62](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L40)

Game and place confirm the child is in the right story. The heading below supplies the action. Keep the place and let the dialog name follow the current heading for spoken navigation.

### 2 · Opening or return to the eight portraits

> Pick your cadet. / Tap a picture.

**Keep** · clear · inviting · [KIS-Cadet.html 13262,13264-13265](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L13262)

A personal choice comes first. The second instruction lives in the desk behind the dialog, so the visible heading must stand alone. Keep the heading with the pictures. If help is needed, put it inside the dialog.

### 3 · Opening and later portrait buttons

> Cadet 1 … Cadet 8

**Revise** · unclear · flat · [KIS-Cadet.html 13262](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L13262)

Numbers distinguish buttons but give no way to imagine the portraits. The current portrait has a visual outline only. Give each portrait a distinguishing detail after checking the art. Announce the selected one when returning.

**Try** Cadet {number}, {visible detail}. Your current cadet.

### 4 · Change my cadet, decline

> Keep my cadet / You keep your cadet.

**Keep** · clear · useful · [KIS-Cadet.html 13265,13267](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L13265)

The exit confirms the old choice survives. The first visit still requires one choice. Keep this option on returns.

### 5 · Choosing a new portrait

> That is you now.

**Unused** · clear · useful · [KIS-Cadet.html 13269](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L13269)

Both KIS routes pass a callback. This inherited confirmation is skipped. Check the changed portrait itself on return.

### 6 · Opening 1 of 7

> Earth needs your help! / It’s 2028. Our cities are crowded. Our oceans are dirty. It’s getting harder to grow food.

**Keep** · clear · inviting · [opening.js 4](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L4)

The three problems are familiar and serious enough to make a child wonder how they can help. The next page supplies a mission. Keep the story year and visible problems together.

### 7 · Opening 2 of 7

> Project Second Home / Could people live on another world? Earth needs explorers to find out.

**Keep** · clear · inviting · [opening.js 5](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L5)

The project name gains meaning through a question the child can explore. It leaves the answer open. Keep the question before Sal’s photo.

### 8 · Opening 2, canvas above the question

> Crowded cities / Dirty oceans / Food is hard to grow

**Keep** · clear · useful · [KIS-Cadet.html 10632](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L10632)

Icons and captions recall the stakes from page one. A child listening has already heard these ideas. Keep these captions short. Check the rightmost one on narrow screens.

### 9 · Opening 3 of 7

> Why you? / Kids ask questions grown-ups sometimes miss. Sal is an explorer. Look at Sal’s photo. What would you ask about?

**Keep** · clear · inviting · [opening.js 6](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L6)

It gives children an explorer’s strength and asks them to use it now. Neither response is graded. Keep the invitation and Sal’s name.

### 10 · Opening 3, painted photo description

> Sal’s photo of a bent green island in blue water.

**Revise** · unclear · useful · [opening.js 15](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L15)

A listener gets the island and water, but the hill in the adjacent choice has no introduction. The explanation should leave the green patch a mystery. Include the hill without identifying trees or claiming the water is safe.

**Try** Sal’s photo shows a curved green island in blue water. There’s a hill on the island.

### 11 · Opening 3, fallback picture

> Sal’s photo of a green island shaped like a bent finger, surrounded by blue water

**Unused** · clear · inviting · [opening.js 16](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L16)

The comparison is memorable but this guest includes A7. The fallback never supplies the spoken description. Review the actual painted description on line 15.

### 12 · Opening 3, all responses

> The hill / The water / Maybe later

**Keep** · clear · inviting · [opening.js 86-87,92-96](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L86)

A child can follow either curiosity or wait. Survey recalls the chosen topic, and waiting still leaves the jar and both views available. Keep both equal choices and the genuine exit.

### 13 · Opening 4 of 7

> Your flight school / You’re a cadet. That means you’re learning to fly at Kepler International Space Station. We call it KIS.

**Keep** · clear · useful · [opening.js 7](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L7)

Explains the earlier portrait label and the station name without requiring prior knowledge. The new pilot role makes the choice matter. Keep the explanation. Consider moving the short definition next to the first portrait choice.

### 14 · Opening 4 after asking about the hill or the water

> Sal says, “I’ll show you the {hill/water}. Find my jar in the Survey Room!”

**Revise** · unclear · inviting · [opening.js 80,84](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L80)

The remembered question rewards curiosity and provides a destination. A water jar makes sense. The hill is in a photo beside it. Another jar contains mustard in Dining. Give each reply a concrete reason to look in Survey. Keep silence after Maybe later.

**Try** Hill — Sal says, “I took another photo from the shore. It’s by my jar in the Survey Room!” Water — Sal says, “I brought some back! Look for my jar in the Survey Room.”

### 15 · Opening 5 of 7

> A ship of your own / The crew has some old ships to fix. This one is yours to rebuild. It needs five parts to fly.

**Keep** · clear · inviting · [opening.js 8](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L8)

The old hull changes a faraway mission into something the child owns. Five gives a long goal, but the playable day needs its own boundary at naming. Keep ownership and five here. Tell both readers and skippers what can be earned today at the dock.

### 16 · Opening 5 and naming, image descriptions

> Your orange ship

**Keep** · clear · useful · [opening.js 83,120](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L83)

Colour and ownership tie the same hull to two screens and to the dock. Preserve the distinguishing colour.

### 17 · Opening 6 of 7

> Five galaxies / Out there, help may be far away. Learn to fly, protect your ship and fix it. Tell Earth what you find.

**Keep** · clear · inviting · [opening.js 9](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L9)

Distance gives training a reason. Reporting back connects the pilot to the question on Earth. Keep the reporting goal open. Make the two available courses explicit at the dock.

### 18 · Opening station view, galaxies and ride

> KIS

**Keep** · clear · useful · [KIS-Cadet.html 10617](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L10617)

The repeated emblem links the flight school and destination without more reading. Keep the expanded name in the nearby story.

### 19 · Opening 6, map labels

> Galaxy Numerix / Galaxy Patternox / Galaxy Metrica / Galaxy Geometrica / Galaxy Databa

**Revise** · clear · inviting · [KIS-Cadet.html 6644-6648,10636](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L6644)

Five distinctive names make a wider world imaginable. They are painted on canvas and absent from Read to me. Offer an optional spoken map description. Require no recall for progress.

**Try** The map shows five galaxies. They’re called Numerix, Patternox, Metrica, Geometrica and Databa.

### 20 · Opening 6, captions at canvas width 520 and up

> Dive into number riddles! / A universe of wild shapes!

**Keep** · clear · inviting · [KIS-Cadet.html 10636,10642](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L10636)

The teasing subjects make two of the names understandable. They do not instruct a child to choose a route now. Keep these optional map captions short.

### 21 · Opening 6, other wide captions

> Navigate the ever-changing patterns! / Where numbers dance and play! / A maze bursting with cosmic facts!

**Revise** · unclear · flat · [KIS-Cadet.html 10636,10642](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L10636)

The slogans sound grand but the three subjects blur. A reader gets little sense of what Metrica or Databa might involve. Suggest one child-sized question per galaxy without promising an activity here.

**Try** What comes next in the pattern? / How far could you fly? / What can you learn from a chart?

### 22 · Opening 6, old Patternox description

> Its wormhole is broken.

**Unused** · unclear · flat · [KIS-Cadet.html 6645](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L6645)

The camera takes names from GAL and captions from BEATLINES. The broken route is absent. Leave this out of the current story.

### 23 · Opening 7 of 7

> Jo, your pilot / All aboard! / “Buckle up, Cadet! I’ll fly you to KIS. Next time you leave the station, you’ll be the pilot.”

**Keep** · clear · inviting · [opening.js 10,82](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L10)

Jo gives the child a seat and a future turn at the controls. The destination is clear. Flight in their own ship lies beyond this visit. Keep Jo’s promise as a future goal and explain today’s limit after landing.

### 24 · Opening progress

> Galaxy Math Quest · {1–6} of 7 / Jo, your pilot · 7 of 7

**Keep** · clear · useful · [opening.js 82](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L82)

The short count bounds the reading and identifies the speaker at the change of voice. Keep this separate from part and task counts.

### 25 · Opening, movement between pages

> Next / Ride the shuttle / Your shuttle is docking at KIS Station.

**Keep** · clear · inviting · [opening.js 87,95-102](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L87)

The last button gives the child control of the ride. The landing line makes the short wait legible. Reduced motion goes straight to naming. Keep the action change on the last page.

### 26 · Opening, optional narration

> Read to me / The hill, the water, or maybe later.

**Revise** · unclear · useful · [opening.js 88,104](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L88)

It reads the questions and reply, but the photo description and the Jo speaker tag sit outside the spoken string. A listener hears choices about an unseen subject and a new “I”. Read the island description with the choices and identify Jo before her line. Check on a speaking device.

**Try** Sal’s photo shows a curved island in blue water. What would you ask about? The hill, the water, or maybe later? / Jo, your pilot, says…

### 27 · Opening, leave the story or ride

> Skip

**Revise** · unclear · useful · [opening.js 89,105,108-114](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L89)

It skips all remaining pages and lands at naming. A child expecting to skip one page may miss Sal or Jo, though both remain available later. State the destination and keep the shortcut on every page and during the ride.

**Try** Skip to the dock

### 28 · Dock, first visit including Skip

> KIS Station · Arrival Dock / “She’s yours to rebuild!”

**Revise** · unclear · inviting · [opening.js 119,121](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L119)

The destination and ownership are strong. Someone who skipped the story has no speaker for “she”. The picture alone must explain the line. Welcome the child and identify the speaker and ship on either route.

**Try** Jo says, “Welcome to KIS! This ship is yours to rebuild.”

### 29 · Dock, before naming

> Your ship needs five parts to fly. Finish three training tasks to earn each part. What will you call your ship?

**Revise** · conflicts · inviting · [opening.js 122](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L122)

A child can reasonably expect fifteen tasks to finish the ship. Only Engine and Shield award parts. A player who practises elsewhere first can work hard with no mark. Keep five as the goal. Make today’s two courses and the three-task rule visible even after Skip. Leave exploration optional.

**Try** Your ship needs five parts to fly. Today you can earn the Engine Core and the Shield Generator. Each takes three tasks. What will you call your ship?

### 30 · My ship, first name later or rename

> Your ship / What will you call it? / The {name} / Which name do you want to paint on the side?

**Keep** · clear · inviting · [opening.js 121-122](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L121)

The current name comes back and “paint” predicts the actual lettering. No need to repeat first-day instructions here. Keep the distinction between first naming and repainting.

### 31 · Naming and renaming

> {three names} / Show me three more / Later / Keep my name

**Keep** · clear · inviting · [opening.js 123-125,127-128](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L123)

Trying another set and declining are genuine choices. The current name is protected until a new name is tapped. Later gives no reminder where to return. Keep all three options. Point a waiting child back to My ship in the welcome.

### 32 · Ship name generator, all permitted pairs

> Swift … Super / Comet … Nova / Swift Comet, Curious Otter, Valiant Quasar

**Keep** · clear · inviting · [KIS-Cadet.html 9544,9546,9551-9553](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9544)

The two 60-word lists give 3,586 allowed combinations after filtering. Animal and space names give personality. Unfamiliar names can be passed over. A set never repeats a word or the current name. Preserve filtered choice, free reshuffling and the option to return. Check long pairs such as Sparkling Dragonfly on the hull.

### 33 · Names deliberately filtered

> Silver Fox / Lunar Lander / Bright Spark / Silver Hawk / Lunar Moon / Lunar Moonbeam / Solar Sunbeam / Super Galaxy

**Unused** · clear · useful · [KIS-Cadet.html 9544,9546](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9544)

The eight blocked pairs and matching four-letter starts cannot be offered. They provide no player prompt. Exclude them from the examples of playable names.

### 34 · Legacy name picker and net responses

> Pick a name for your ship. / The server did not answer. Try again. / A classmate flies a ship with that name. / You paint the name on the hull

**Unused** · clear · useful · [KIS-Cadet.html 9573-9575,9578,9581-9582,9584](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9573)

KIS uses kisNames and a guest callback that supplies its own acknowledgement. The network conflicts and old picker are absent on this route. Judge the guest acknowledgement and Later where they appear.

### 35 · First naming and later changes

> You name your ship {name}.

**Keep** · clear · inviting · [opening.js 132](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L132)

Hearing the exact choice and seeing it repainted rewards authorship. It also works when the child changes it later. Keep the name in the confirmation.

### 36 · Arrival after naming, Later or Escape

> Jo says, “You choose where to start. I’m here if you need me.”

**Revise** · clear · inviting · [opening.js 137,143-145](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L137)

Jo allows a detour instead of assigning an errand. If the ship is still unnamed there is no route back in her welcome. Keep her welcome. Add one sentence only for Later.

**Try** Jo says, “You choose where to start. I’m here if you need me. You can name your ship later in My ship.”

### 37 · My ship, current identity

> {ship name} / Your ship / Change the name / Name my ship

**Keep** · clear · useful · [opening.js 164-166](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L164)

The label switches when a name exists, making the deferred choice recoverable. The text carries the name even though the portrait has empty alt. Keep the selected name beside the control.

### 38 · My ship, cadet

> Your cadet / Change my cadet

**Revise** · unclear · useful · [opening.js 167-169](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/opening.js#L167)

The button invites trying another look. An empty image description and generic label do not identify which cadet is saved. Echo the selected portrait’s number and distinguishing detail in accessible text.

**Try** Your cadet is Cadet {number}, {visible detail}.

### 39 · Any room, two browser tabs with different saves

> A newer save / Game paused / You played in another tab. Open your latest save here to keep playing. / Open latest save

**Revise** · clear · useful · [guest-tab.js 15-18](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/guest-tab.js#L15)

The interruption protects work and offers one recovery. “Tab” and “save” assume browser vocabulary. Changes can also occur without a deliberate second play. Use neutral words for the other copy and preserve the single recovery action. Test a pending draw from both copies.

**Try** Game paused. Your game changed in another window or tab. Open your latest save to keep playing. / Open latest save

### 40 · Mission, My ship and conversations with 0–2 marks

> Shield Generator · {n} of 3 tasks complete. / Engine Core · {n} of 3 tasks complete.

**Keep** · clear · useful · [award-room.js 26,33](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L26)

A named course keeps a small count separate from the ship total. Seeing a mark survive a detour helps a child decide to finish. Keep both counts tied to the course name.

### 41 · Mission, My ship, crew and displays after three marks without a choice

> Shield Generator · 3 of 3 tasks complete. See Coach Rae in Shield Bay. / Engine Core · 3 of 3 tasks complete. See Pip in Engine Bay.

**Revise** · clear · useful · [award-room.js 25,32,37,59,139](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L25)

Names and locations direct a return even when the last job was elsewhere. The child has earned a part and may still wait to choose its version. Name the purpose of that visit, especially after Later.

**Try** See Coach Rae in Shield Bay to choose your shield. / See Pip in Engine Bay to choose your Engine Core.

### 42 · Chosen but still waiting, including either order and reload

> Your {variant} is ready. Add it to your ship at the Arrival Dock.

**Revise** · clear · inviting · [award-room.js 24,31,47-50,85](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L24)

It remembers the exact reward and distinguishes earning from fitting. With two waiting, Mission shows one at a time and My ship still lists both. Keep the variant name. Include the actual trigger for adding it.

**Try** Your {variant} is ready. At the Arrival Dock, tap your ship to add it.

### 43 · Installed, My ship, Jo and exhibit report

> {shield name} protects your ship from rocks. / {core name} starts your engine.

**Keep** · clear · inviting · [award-room.js 23,30](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L23)

A named piece now has a job the child can watch at the dock. The names refer to all four possible variants per part. Keep the saved names and concrete effects.

### 44 · Engine ready, Control or Jo

> Your engine is ready. Tap your ship at the Arrival Dock to test it.

**Keep** · clear · inviting · [award-room.js 36](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L36)

An exact place and action invite the optional test, including on return. Keep the trigger and avoid suggesting it grants another mark.

### 45 · Survey flight set completed first

> Find Pip in Engine Bay. Check the plugs and cool the pipes.

**Keep** · clear · useful · [award-room.js 38](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L38)

The clue respects the distant start and points to both remaining tasks without ordering them. Keep the two physical clues together.

### 46 · Engine, plug job still open

> In Engine Bay, find the panel with shapes. Each socket needs a plug.

**Keep** · clear · useful · [award-room.js 39](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L39)

It links an unfamiliar socket to something the child can put in it. The child still decides which plugs fit. Keep the visual target and leave counting open.

### 47 · Engine, plugs fitted and pipes still hot

> In Engine Bay, look for hot spots on the pipes. Can you cool them?

**Keep** · clear · inviting · [award-room.js 40](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L40)

The heat is a reason to inspect the pipes. The child still has to identify the hottest one. Keep the practical question.

### 48 · Engine, only flight set left

> Can you keep the engine cool in flight? Try the Star Map in the Survey Room.

**Keep** · clear · inviting · [award-room.js 41](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L41)

The clue explains why a map in another room belongs to an engine course. It leaves the route open. Keep the question, object and destination.

### 49 · Mission before any credited task

> Choose your first part. Meet Pip in Engine Bay or Coach Rae in Shield Bay. Three tasks earn one part.

**Revise** · unclear · inviting · [award-room.js 56](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L56)

“Choose” can suggest committing to a course or tapping a part. A child can mix courses or begin with Shuttle 3. This is the first strong opportunity to set today’s limits. Name today’s two parts and preserve the freedom to begin elsewhere.

**Try** Today you can earn an Engine Core and a Shield Generator. Each takes three tasks. Start anywhere. Pip in Engine Bay and Coach Rae in Shield Bay can help.

### 50 · Mission after partial Engine or Shield work

> {Engine report and clue} / Need a clue? Ask Coach Rae in Shield Bay. / Try your ship at the Arrival Dock for another task.

**Revise** · clear · useful · [award-room.js 53-55](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L53)

The clue follows recent work and distinguishes the dock repair from the bay activities. An engine clue is more specific than the vague dock hint. Keep both routes. Give the dock visit a purpose without forcing its order.

**Try** Shuttle 3 needs help. Tap your ship at the Arrival Dock to answer.

### 51 · Mission after Shield first, no Engine marks

> 1 of 5 parts added. Meet Pip in Engine Bay to start your Engine Core.

**Revise** · unclear · useful · [award-room.js 51](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L51)

“Start” sounds like the engine test, which requires the core to have been earned and added. Make this the invitation to train.

**Try** 1 of 5 parts added. Meet Pip in Engine Bay to start earning your Engine Core.

### 52 · Mission after Engine first, no Shield marks

> 1 of 5 parts added. For a shield, tap your ship and choose “Help Shuttle 3”.

**Revise** · clear · inviting · [award-room.js 52](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L52)

The named option matches the hull menu. A child checking from another room needs the ship’s location. Keep the real button name and say where.

**Try** 1 of 5 parts added. To earn a shield, tap your ship at the Arrival Dock and choose “Help Shuttle 3”.

### 53 · Mission after both installations, either order

> 2 of 5 parts added. Both tests are ready at the dock. The other bays are for practice today.

**Revise** · clear · useful · [award-room.js 46](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L46)

Finally sets the playable limit. Both tests can be repeated even if one was tried before the other installation. This deserves a celebration after six jobs. Keep the limit visible earlier and give the child a reason to revisit the hull.

**Try** You added both of today’s parts! That’s 2 of 5. You can test your engine and shield at the Arrival Dock or practise in the other bays.

### 54 · Coach Rae, Jo, My ship and Control before rescue

> At the Arrival Dock, tap your ship. Choose “Help Shuttle 3” to fix another ship’s shield.

**Keep** · clear · inviting · [award-room.js 60](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L60)

The apparent oddity of tapping one ship to repair another is explained. The child can find the exact action without being given the maths. Retain “another ship” and the button name.

### 55 · Shield, repair done and both bay activities open

> In Shield Bay, look for the screen with rocks and the grid of lights.

**Keep** · clear · useful · [award-room.js 61](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L61)

Two distinct objects let the learner choose either job. No order or solution is implied. Keep both landmarks.

### 56 · Shield, only Asteroid Field left

> In Shield Bay, can you protect the ship on the screen with rocks?

**Revise** · unclear · inviting · [award-room.js 62](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L62)

“With rocks” can sound like a tool for protecting the ship. The rocks are the danger. Put the danger next to the ship and give a separate visual cue.

**Try** Can you protect a ship from flying rocks? Look for the screen in Shield Bay.

### 57 · Shield, only Energy Grid left

> A mechanic needs backup power. Look for the grid of lights in Shield Bay.

**Keep** · clear · inviting · [award-room.js 63](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L63)

Somebody needs help and the clue identifies the right object. The child still has to work out the share. Keep the mechanic and the grid together.

### 58 · First or second mark, notice after closing a job

> Engine Core / Shield Generator · {1 or 2} of 3 tasks complete. / One more task to earn this part. / Two more tasks to earn this part.

**Keep** · clear · useful · [award-room.js 75,77-78](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L75)

The Shield countdown affirms what remains. Engine gives a named next clue instead. A child who closes the task can reconnect the card to progress. Keep the count and part together. Allow the learner to continue exploring.

### 59 · Third mark, credit in either room

> Congratulations! You earned your {part}. See Pip in Engine Bay. / See Coach Rae in Shield Bay.

**Keep** · clear · inviting · [award-room.js 75-76,78](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L75)

Celebration follows the whole set. Returning to the right person is a concrete next step even if the third mark came at the dock or in Survey. Keep both destinations. Carry the purpose of choosing into the persistent report.

### 60 · Pip at three marks, before and after choosing

> I saved your engine for you. / You earned your Engine Core! It gives your ship the power to start its engine. / See my engine / Choose my engine

**Revise** · unclear · inviting · [award-room.js 92-94](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L92)

Pip remembers a reservation, but the noun changes from the core to the whole engine. It is the reactor the child chooses. Name the same part consistently and distinguish seeing from choosing.

**Try** “You earned an Engine Core! It gives your engine the power to start.” / “I saved your Engine Core for you.” / Choose my core / See my core

### 61 · Pip, optional chat and refusal

> Talk to Pip / Later / Leave

**Keep** · clear · useful · [award-room.js 95,104](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L95)

The child can still ask about a photo or walk away. Neither action spends the draw. Keep the chat beside the reward and preserve later return.

### 62 · Pip, initial, after Star Map and installed

> The engine needs plugs to start and water to stay cool. / You kept the engine cool in flight! / Your engine can start! Try it at the dock.

**Keep** · clear · inviting · [award-room.js 101-102](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L101)

Pip links plugs and water to an engine and recognises actual flights. The final invitation stays useful on replays. Keep these state changes and the optional dock test.

### 63 · Pip, opening the chat before or after earning a core

> Pip says, {lead} / What can I try? / Leave

**Revise** · conflicts · flat · [award-room.js 102-104](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L102)

This branch replaces the tin story in crew.js 8 but still offers “What was inside?” The cadet has heard of no container. This happens even after installation. Introduce the tin in the question itself or restore its setup alongside the live progress.

**Try** Pip, what do you keep in your tin?

### 64 · Pip at three marks, Talk to Pip before choosing

> What can I try? / See Pip in Engine Bay.

**Redesign** · conflicts · flat · [award-room.js 102-103](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L102)

The report and hint can both send the child to the speaker already in front of them. They must leave and approach again to choose. At three marks, let Pip reopen the offer directly and remember any saved choice. Preserve other questions.

**Try** “Ready to look at your Engine Core?” / Choose my core / See my core / Later

### 65 · Rae, under three marks

> Coach Rae says, “A shield stops rocks from hitting your ship.” / Can I help? / Leave

**Keep** · clear · inviting · [award-room.js 116-117,119](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L116)

The danger grounds the job and asking unlocks a clue for outstanding work. No payment or advance commitment is required. Keep Rae’s practical explanation and voluntary help.

### 66 · Rae, questions about the case

> What are those pictures? / “Those are four kinds of shields. Look for the four pictures on the left.”

**Revise** · clear · flat · [award-room.js 118](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L118)

The child has already noticed pictures. The reply repeats the count but gives little reason to open the case. Invite comparison and reassure the child that looking is safe.

**Try** “Those are four kinds of shields. Tap the display on the left to see how they differ. You can look before you choose.”

### 67 · Rae after installation

> Your {name} is on your ship. Now you can test it at the dock!

**Keep** · clear · inviting · [award-room.js 109](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L109)

The name confirms the saved shield and the test can be repeated without another draw. Keep the exact variant. Offer a test even on later visits.

### 68 · My ship, all states

> {n} of 5 parts added / Engine Core / Shield Generator / {n} of 3 tasks complete / On your ship / See Pip in Engine Bay. / See Coach Rae in Shield Bay.

**Revise** · clear · useful · [award-room.js 126,129-130,137,139](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/award-room.js#L126)

The two rows keep each set of marks apart from installations. A saved choice is named before its status changes to On your ship. Only two rows for five parts leaves the future implicit. Label the two rows as today’s work and retain their dynamic clues.

**Try** Today’s parts

### 69 · Actions in Engine, Navigation, Shield, Weapons and Power

> engine core display / navigation display / shield display / weapons display / power display

**Keep** · clear · useful · [display-walls.js 4,10,13](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/display-walls.js#L4)

Each bay has one named case. The visible name refers to the whole case and gives a second way to reach the pictures. Keep the five names matched to their headings.

### 70 · Display aliases and fallback

> display / wall display / parts display / pictures / Four versions of the {system}.

**Unused** · unclear · flat · [display-walls.js 13,16](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/display-walls.js#L13)

Aliases help match input. The guest intercepts the spot and opens the exhibit instead of saying this generic description. “The Navigation” would read awkwardly. Leave fallback and input aliases out of the spoken route.

### 71 · All exhibits, reward offer, reveal and My ship

> {part variant name}

**Verify** · clear · useful · [exhibit.js 120](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L120)

The same icon and accessible name follow a chosen part. Within a labeled button the outer name gives the readings. On My ship the icon and report can repeat a name. Keep a name when the icon stands alone and check for repeated reading beside the report.

### 72 · Engine and Shield display purpose

> It starts your engine for takeoff. / It blocks rocks in space.

**Keep** · clear · inviting · [exhibit.js 128,130](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L128)

Both tell a child why a ship would need the part. Each purpose can be tested on the dock without leaving it. Keep the short visible effects.

### 73 · Navigation display purpose

> It shows you the way to Voltara.

**Revise** · unclear · inviting · [exhibit.js 129](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L129)

Voltara is a promising destination, but a child can reach the case without meeting anyone who identifies it. There is no journey there in this visit. Name the kind of place and the future use.

**Try** This guide can help you find a planet called Voltara.

### 74 · Weapons display purpose

> Your cannons fire in pairs.

**Revise** · unclear · useful · [exhibit.js 131](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L131)

The fact connects to the model, but gives no reason to care about pairs. A single firing is possible in practice. Relate this to Nia’s experiment while leaving the effect for discovery.

**Try** Why fire two cannons together? Try one cannon on Nia’s model and watch the ship.

### 75 · Power display purpose

> It powers your lights and radio.

**Keep** · clear · useful · [exhibit.js 132](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L132)

Two familiar devices explain an abstract part. They give the learner a reason to care about power. Keep both examples.

### 76 · Five display dialogs and return

> Engine Core / Navigation / Shield / Weapons / Power / Back to bay

**Keep** · clear · useful · [exhibit.js 139-140,143-146](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L139)

A heading names the system and its description supplies the job. Returning closes the case and leaves the learner in the same bay. Preserve the quick exit and linked spoken description.

### 77 · Display stat key

> HP = health points / More helps you last longer. / AP = attack points / More helps you hit harder.

**Revise** · unclear · useful · [exhibit.js 148-149](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L148)

The effects are tangible, but no battle is identified. A child might expect these numbers to change the rock job, launch or dock test. State the setting before interpreting the points. Repeat a short key on the award screen.

**Try** In card battles, health points (HP) help your ship last longer. Attack points (AP) help it hit harder.

### 78 · Twenty variant buttons

> {name}, {hp} health points, {ap} attack points / {hp} HP / {ap} AP

**Keep** · clear · useful · [exhibit.js 154,156-157](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L154)

A child can compare the same two measures on all four pictures. The spoken label expands both units including zero. Keep the stats in matching order and retain the selected state.

### 79 · Display before tapping any part

> Tap a picture to compare.

**Keep** · clear · inviting · [exhibit.js 160](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L160)

The invitation is small and safe. It offers information without spending a choice. Keep it in the case. Consider naming Standard as the reference.

### 80 · Five display help toggles

> Standard or Lucky Draw? / Back to comparison

**Revise** · unclear · useful · [exhibit.js 161,169](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L161)

This resembles a binding choice at a display that only explains. In three bays it opens an availability notice and after a choice a progress report. Back restores the previous comparison. Make the button match its current purpose. Preserve the way back.

**Try** How can I earn one? / Can I earn this today? / See my part / Back to comparison

### 81 · Engine display before and after three jobs

> Finish three Engine tasks. Pip offers Standard or one draw. Two jobs are here. Try the Star Map in the Survey Room.

**Revise** · unclear · useful · [exhibit.js 173](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L173)

The cross-room clue matters on a first visit. It can send a child back to a completed map and leaves the risk of the draw unexplained. At three marks the report changes correctly. Use the live missing-job clue and explain the choice without implying a draw here.

**Try** Pip offers the Standard Reactor or one draw for a surprise core. Finish three Engine tasks first. {clue for remaining work}

### 82 · Navigation, Power or Weapons exhibit help

> You can compare them here. Today you can earn the Engine Core and Shield Generator.

**Revise** · clear · useful · [exhibit.js 174](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L174)

Sets a real limit while preserving curiosity about other systems. Hidden behind a question about drawing, this may arrive too late. Keep these facts. Move the practice message beside the job description before a child starts work.

**Try** You can practise here. Today you can earn the Engine Core and Shield Generator.

### 83 · Rae’s case after the challenge or a saved choice

> You changed this draw. Standard or stronger. {n} gold chances in ten.

**Revise** · unclear · inviting · [exhibit.js 175](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L175)

It remembers the improved tray. The fragment can sound like a promise of gold. After a choice the display properly uses the saved report. Connect the number to actual gold cards and the one remaining draw.

**Try** You changed your draw! {n} of the 10 cards are gold. You can draw a Standard Shield or a stronger one.

### 84 · Shield case before choosing or finishing the lesson

> Finish three Shield tasks. Coach Rae offers Standard or a draw. You could get a weaker shield, the same one or a stronger one.

**Revise** · unclear · inviting · [exhibit.js 176](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L176)

The risk is honest before the challenge. The message still says to finish tasks when all three are done and the child has merely deferred. Switch the introduction at three marks and keep Rae’s explanation of the risk.

**Try** You earned a shield! See Coach Rae to take Standard or draw once. You might draw a weaker shield, Standard or a stronger one.

### 85 · Standard selected or another picture selected

> {Standard name} Adds {hp} HP and {ap} AP to your ship. / Compared with Standard / same / {n} more / {n} fewer

**Revise** · clear · useful · [exhibit.js 185-187](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/exhibit.js#L185)

The Standard values anchor both differences. Equal attack on many pictures and opposing changes on some make real comparisons possible. The capitalised verb after the name reads like a second heading. Keep the reference, signs and units. Read the baseline as a sentence.

**Try** {Standard name} adds {hp} HP and {ap} AP to your ship.

### 86 · Engine case and Pip, HP/AP

> Neutron Reactor 23/0 / Tough, but it adds no attack. / Standard Reactor 20/5 / Steady and strong. A good engine for any ship.

**Keep** · clear · useful · [KIS-Cadet.html 5172](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L5172)

The red core truly adds no attack. The green description is reassuring and its certainty is supplied alongside the numbers. Both are reactor names the child can keep. Retain names, numbers and direct description of the trade.

### 87 · Engine case and Pip, HP/AP

> Quantum Reactor 18/10 / Not as tough, but it adds more attack. / Stellar Reactor 40/5 / A rare find! The toughest engine of all.

**Keep** · clear · inviting · [KIS-Cadet.html 5173](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L5173)

Quantum trades health for attack. Stellar really has the highest health, while the blue one attacks harder. Calling Stellar toughest avoids claiming it wins on every measure. Preserve the distinction between toughest and hardest hitting.

### 88 · Navigation case, HP/AP

> Astrolabe Navigator 5/5 / Standard Navigator 15/5 / Celestial Cartographer 25/0 / Cosmic Navigator 20/10

**Revise** · unclear · inviting · [KIS-Cadet.html 5174-5175](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L5174)

The unusual names suggest exploration but two require specialist vocabulary. The picture, points and role are what let readers compare a guide that lasts longest with one that adds the most attack. Keep the names and explain the hard words on inspection.

**Try** An astrolabe helps you find your way by the stars. A cartographer makes maps.

### 89 · Shield case and Rae, HP/AP

> Quantum Deflector 25/5 / A thin shield. It breaks more easily. / Standard Shield 30/5 / A good, simple shield you can trust.

**Keep** · clear · useful · [KIS-Cadet.html 5176](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L5176)

The thin shield has less health with the same attack. The familiar Standard is a meaningful safe option. The red description disappears after the boost. Keep the difference and reassuring choice.

### 90 · Shield case and Rae, HP/AP

> Neutron Wall 40/5 / A thick, heavy wall. Hard to break. / Nova Shield 50/10

**Keep** · clear · inviting · [KIS-Cadet.html 5177](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L5177)

The wall image explains higher health. Nova leads both numbers, so the gold prize is easy to value. Keep the concrete wall and named prize.

### 91 · Weapons case, HP/AP

> Pulsar Phaser 9/10 / Standard Arsenal 10/10 / Proton Launcher 15/10 / Supernova Arsenal 15/20

**Keep** · clear · inviting · [KIS-Cadet.html 5178-5179](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L5178)

Names suggest distinct weapons. Three have equal attack, so looking closely at the health score matters. A child need not decode “arsenal” to compare them. Keep the four distinct pictures and explain the group as cannons.

### 92 · Power case, HP/AP

> Proton Generator 28/0 / Standard Battery 25/5 / Quantum Dynamo 30/10 / Galaxy Battery 40/10

**Keep** · clear · inviting · [KIS-Cadet.html 5180-5181](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L5180)

Battery is a familiar anchor for the other names. The red and green versions make a genuine trade, and blue and gold tie on attack. Keep the names, zero and both points visible.

### 93 · Practice-only part descriptions

> An old, small map-reader. / A good, steady guide / The toughest navigator / Tough, and it adds the most attack. / Hits as hard / A good, steady weapon. / A rare find! / Tougher than the Standard Battery / A good battery

**Unused** · clear · useful · [KIS-Cadet.html 5174-5175,5178-5181](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L5174)

The exhibit uses the first three fields only. No coach offers Navigation, Weapons or Power here. The twelve longer description fields never explain the pictures to this child. Assess the names and numbers independently of these hidden definitions.

### 94 · Overridden Nova detail and old tier captions

> The strongest shield, with extra attack too. / Below the middle / The middle / Above the middle / The lucky draw

**Unused** · clear · useful · [KIS-Cadet.html 5177,5182](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L5177)

Rae substitutes a shorter line for Nova. The guest displays tier colours and skips these captions. The actual chances depend on earlier choices. Use the live tray and Rae’s actual line for review.

### 95 · Pip and Rae, choosing or returning

> Pip / Coach Rae · 3 of 3 tasks complete / 3 of 3 complete / Later

**Keep** · clear · useful · [coach.js 5-7,21-23](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L5)

The speaker and full count explain why the choice appeared. Even where “tasks” is hidden, the part and the count are adjacent. Later leaves this choice open before commitment. Keep the way back and the earned count.

### 96 · Choice after bypassing exhibits

> HP = health points · AP = attack points / {n} HP · {m} AP

**Revise** · unclear · useful · [coach.js 13-14,61,63](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L13)

A child may arrive without the display’s explanation. Expanding the units gives no reason why they matter or which is better for a battle. Add a practical interpretation before commitment.

**Try** In card battles, more HP helps your ship last longer. More AP helps it hit harder.

### 97 · Ten chances before and after a lesson

> red card / green card / blue card / gold card

**Revise** · clear · useful · [coach.js 37,65](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L37)

The spoken sequence follows the pictured cards, including changed positions. It does not say how the colours map to the models unless the child also inspects them. Give the tray a short group name and keep each colour matched to its model.

**Try** One card will be drawn from these ten if you choose Lucky Draw.

### 98 · Rae’s unmodified offer

> Take Standard for sure. Or draw one card. Your shield could be weaker, the same or stronger.

**Revise** · clear · inviting · [coach.js 39-45,52](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L39)

Even a weaker outcome is mentioned. In this guest the ordinary tray has all three possibilities. The choice is saved as soon as a button is tapped. Keep the risk and clarify the single chance before the buttons.

**Try** You can take the Standard Shield or draw once. The draw might give you a weaker shield, Standard or a stronger shield. You keep what you draw.

### 99 · Pip’s offer

> Take Standard for sure. Or draw once. You might gain health but lose attack, or the other way round.

**Revise** · unclear · inviting · [coach.js 51](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L51)

Red and blue trade different points, but the draw may also give Standard or a gold core with the same attack and more health. “Lose” can sound like damaging a ship. Explain the draw can repeat Standard. Ground changes in the green baseline and keep the comparison available.

**Try** Take the Standard Reactor or draw once. You could get Standard too. Some cores give you more health but less attack. Others hit harder but give you less health.

### 100 · Rae, optional lesson

> Try a challenge / Turn 1 red card gold / Turn 2 red cards gold for this draw only. / Shield challenge

**Revise** · clear · inviting · [coach.js 48,54,83](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L48)

The visible improvement gives a reason to try the maths. The number can change after an earlier installed draw. The lesson is optional and limited to Shield. Say that finishing is what saves the change. Keep both quantities and the exit.

**Try** Try a challenge / Finish it to turn {1 red card or 2 red cards} gold for this draw only.

### 101 · Rae, successful challenge including later return

> No red left! You can draw Standard or a stronger shield. / {g} out of 10 = {10g}% chance of Nova. One draw. {10−g} cards aren’t gold.

**Keep** · clear · inviting · [coach.js 50,53](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L50)

The remaining risk and the better chance appear together. Installed Engine outcomes can make this 30%, 40% or 50%. A saved lesson keeps its own tray. Keep the actual total, the other outcomes and the single draw side by side.

### 102 · Pip and Rae, choice opening

> Choose your Engine Core / Tap a core to compare. It starts your engine. / You kept the ships safe! / You earned a Shield Generator. Tap a shield to compare.

**Keep** · clear · inviting · [coach.js 55,64](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L55)

Rae recognises the rescue. Pip gives the core a practical purpose. Inspection is distinct from committing to a result. Keep both invitations and acknowledge the completed work.

### 103 · Fallback coach heading

> You earned a shield!

**Unused** · clear · inviting · [coach.js 55](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L55)

The guest calls the coach with atBay true. Rae’s actual greeting refers to the ships kept safe. Exclude this alternate greeting from first contact.

### 104 · Inspect any of the four models

> Inspect {name}, {colour}, out of this draw, {hp} health points, {ap} attack points

**Keep** · clear · useful · [coach.js 57-58,61](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L57)

The spoken name includes the colour, actual scores and availability. The excluded red shield remains inspectable after a successful lesson. Keep the exclusion in the name when it applies. Keep the selection state independent of the draw.

### 105 · Gold outcome preview

> Gold wins Stellar. / Gold wins Nova.

**Revise** · clear · inviting · [coach.js 66](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L66)

The short names point back to the best health scores, though “Stellar” may be read as praise rather than a part. Echo the complete part name to help a child match the gold star.

**Try** Gold wins the Stellar Reactor. / Gold wins the Nova Shield.

### 106 · Only two binding choices

> Take Standard / Lucky Draw

**Revise** · unclear · inviting · [coach.js 69](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L69)

Both buttons make a permanent choice. A child can easily mistake Lucky Draw for a second explanation after seeing the same phrase on the wall. Keep both options visible. Warn before the tap that one result is saved.

**Try** Take Standard / Lucky Draw / You can choose once. We’ll save your part.

### 107 · Model feedback and exclusion

> The strongest shield. / Guaranteed if you take Standard. / {n} more, fewer or same HP, AP vs Standard. / Out of this draw.

**Revise** · unclear · useful · [coach.js 74,76,78-79](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L74)

The differences are true, but “vs” and the fragment about exclusion are less direct than the exhibit’s comparison. The numbers still apply when the red option disappears. Use the display’s reference and name what changed. Preserve the highest shield claim.

**Try** The strongest shield. / Take Standard to get this one for sure. / Compared with Standard, {HP difference} and {AP difference}. / This one is out of your draw.

### 108 · Reveal and resumed choice

> Your engine / Your shield / Lucky Draw / {name} / Card battles · {hp} HP · {ap} AP

**Revise** · clear · inviting · [coach.js 94-98,104,115-119](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L94)

The final name comes into focus even on a quiet return. This can be the first reference to card battles and comes after the choice. This guest has no battle to start. Retain the saved name and stats. Explain the future use before choosing.

**Try** For future card battles · {hp} HP · {ap} AP

### 109 · Reveal, named and unnamed hull

> For {ship name or your ship} / Walk to the Arrival Dock. Tap your ship to add it.

**Keep** · clear · inviting · [coach.js 101,109](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L101)

The destination and tap are specific. A child who deferred naming can still add a reward to the correct hull. Keep the exact location and action.

### 110 · Reveal after Standard or draw, including reopen

> Later / Take my engine / Take my shield

**Redesign** · conflicts · flat · [coach.js 102,110-111](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L102)

Both controls close the same panel. The reward is already saved and available at the dock either way. A child can think one action collects it and the other puts it back or permits another draw. Acknowledge the saved result. Offer one honest return action while leaving installation for the dock.

**Try** I’ve saved your {part}. You can add it at the dock whenever you’re ready. / Back to the bay

### 111 · Legacy coach installation

> Add to my ship / Engine added! / Shield added! / You added the {name} / It powers your engine. / It blocks rocks in space. / All five parts help your ship in card battles. / {n} of 5 parts added / Back to bay

**Unused** · clear · useful · [coach.js 102,112,137,140-142](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/coach.js#L102)

The guest always uses a bay offer and visits installed equipment through other branches. The active installation is at the hull. These sentences cannot supply a missing explanation before the choice. Review arrival.js for actual add and test text.

### 112 · Reveal template

> ? / LUCKY DRAW!

**Verify** · clear · inviting · [draw.js 7,13-14,19-22](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/draw.js#L7)

The inserted effects are hidden from screen readers. The coach provides the spoken result. A returned choice skips spinning. Keep the full result outside the decoration. Check if the gold distinction is spoken.

### 113 · Generated reveal fragments

> cards / timing / motion

**Unused** · clear · useful · [draw.py 13-18,21-26](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/draw.py#L13)

The extractor reuses backs, timing and gold motion. It stops before the old result card. These marker names are internal. Use the assembled text at guest lines 28587–28589 and coach.js for the actual panel.

### 114 · Generated reveal, spinning backs and Standard flip

> ?

**Keep** · clear · inviting · [KIS-Cadet.html 28587,28591,28603](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L28587)

The four backs create suspense. The ten chances are already resolved before these backs move. Standard also flips, without a spin. Keep the four-card show. Explain the single pick from ten before the animation.

### 115 · Generated gold reveal and quiet resume

> LUCKY DRAW!

**Revise** · unclear · inviting · [KIS-Cadet.html 28579,28589,28606,28615](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L28579)

The button is called Lucky Draw for every outcome. Only gold gets the banner. Hidden animation text also means a listener may hear just the model name. Preserve the gold-only celebration and add gold to the accessible result, including on return.

**Try** Gold! You got the {name}!

### 116 · Chance tray feeding the visible choice

> {red, green, blue, gold counts}

**Keep** · clear · useful · [KIS-Cadet.html 5193-5196](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L5193)

Only installed parts affect the next uncached tray. First bag has 2 gold. An installed gold leaves 1, an installed non-gold draw gives 3, and a red result also leaves only 1 red. A waiting choice has no such effect. Check both orders, holding one choice, and returning after a boost. Avoid a fixed promise of 20% or 40%.

### 117 · Rae’s optional challenge, start

> Each card has the same chance in your Shield draw.

**Keep** · clear · useful · [chance-lesson.js 36](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L36)

Each individual card is equally likely even though the colours occur different numbers of times. This gives the count a purpose. Keep the equal-chance premise about individual cards.

### 118 · Marking or unmarking in any step

> Mark cards as you count / Tap a card to mark it as you count. / red triangle, green hexagon, blue diamond, gold star / marked, unmarked

**Keep** · clear · inviting · [chance-lesson.js 3,30,37,39,182,195](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L3)

Shapes also distinguish colours. The child can count in any order and undo marks without drawing or receiving the answer. Keep the optional marks and spoken state changes.

### 119 · First question and answer form

> What fraction of the cards are gold? / Gold / out of / Total

**Revise** · conflicts · useful · [chance-lesson.js 43,45-47](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L43)

The form demands actual counts. In a tray with two gold cards a mathematically equivalent 1 out of 5 is rejected as a counting error. A child who knows equivalent fractions can be told to try again unfairly. If exact counts are the goal, ask for them explicitly and acknowledge equivalent reasoning where possible.

**Try** How many gold cards do you see? How many cards are there in all? Use the counts in this tray.

### 120 · Rae’s input controls

> Erase last digit / Number pad / 1 2 3 4 5 6 7 8 9 0

**Keep** · clear · useful · [chance-lesson.js 48,55-56](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L48)

The short names let a child correct a digit. Erasing from an empty Total also returns to Gold. Retain the action name and verify the field change is spoken.

### 121 · Leaving any challenge step

> Go back

**Revise** · unclear · useful · [chance-lesson.js 59,190-192](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L59)

It returns to the offer, while Later closes the whole panel. Both discard unfinished work, including the apparent red-to-gold change. A child can retry but may expect a previous step. Name the destination and disclose when the change is saved.

**Try** Back to shields / Finish the challenge to save your change.

### 122 · Rae’s lesson controls

> Hint / Check

**Keep** · clear · useful · [chance-lesson.js 60-61](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L60)

The child decides whether to ask for help and when to submit. The example hides both until a new answer is needed. Keep help optional and answers editable.

### 123 · Field names and blank states

> Gold / Total / Chance of gold / blank / ? / {value} percent

**Keep** · clear · useful · [chance-lesson.js 68,74-76](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L68)

A spoken label makes a missing number and the percentage unit explicit. The selected box stays identifiable during corrections. Keep values, units and selected states together.

### 124 · Too many digits for the current field

> Tap the box to start again.

**Revise** · unclear · flat · [chance-lesson.js 95](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L95)

Tapping selects an entry for replacement but leaves the old number visible. “Start again” can sound like losing the whole lesson. Say which number will change.

**Try** Tap the number you want to change. Then type a new one.

### 125 · Digits, automatic advance, field choice and emptying

> Gold {n}. Now enter the total. / Tap {Gold or Total} next. / {field} {number or blank}. / Enter gold. / Enter total. / Enter chance of gold.

**Revise** · unclear · useful · [chance-lesson.js 101,106-107,183](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L101)

The automatic jump is helpful and the value is echoed. “Enter gold” and “Enter chance of gold” sound like form instructions and give no units. Keep the live value. Give a specific prompt for each selection.

**Try** How many are gold? / How many cards in all? / What percent are gold?

### 126 · First count correct, example and spoken equivalent

> Yes! Here’s your chance of gold. / {g} out of {total} = {10g}% / Each card has a 10% chance. / {g} out of {total} equals {10g} percent.

**Revise** · clear · inviting · [chance-lesson.js 111-113,118](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L111)

This uses the child’s own tray and teaches before asking. The percent symbol is new. A reader may need to hear why ten equal chances mean ten percent each. Keep the current numbers. Offer a concrete explanation with the example.

**Try** All 10 cards together make 100%. Each has the same chance, so each one is worth 10%.

### 127 · Previewing changed odds

> Turn 1 red card gold / Turn 2 red cards gold

**Revise** · unclear · inviting · [chance-lesson.js 117](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L117)

The visible change is exciting, but it still belongs to the lesson. A child who leaves now loses the change. Signal that there is one more step before the change counts.

**Try** Try turning {1 red card or 2 red cards} gold. Then work out your new chance to keep the change.

### 128 · Percentage step, old and new chances

> Before / What’s the chance of gold now? / Gold now = ?% / Count the gold stars again. / Before, {g} out of {total} was {10g} percent.

**Revise** · clear · inviting · [chance-lesson.js 125,128,141,144-145,147](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L125)

The old value stays for comparison and is described on focus. The changed tray still needs counting. The percent sign alone may be missed. Name the unit in the main question as the blank-answer prompt does.

**Try** What percent of the cards are gold now?

### 129 · Newly changed token, accessible label

> Gold star, was a red triangle

**Keep** · clear · useful · [chance-lesson.js 137](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L137)

The name states both sides of the change without giving a total. A child can locate it after the motion ends. Preserve both shape and colour.

### 130 · Blank percentage or star count typed instead

> What percent is gold now? / Yes, that’s how many stars. What percent is that?

**Keep** · clear · inviting · [chance-lesson.js 152,154](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L152)

Rae recognises correct counting and leaves the conversion to the child. Hint remains available. Keep this partial success before another try.

### 131 · Other wrong percentages

> Try again. Count all the stars, even the new ones.

**Revise** · unclear · flat · [chance-lesson.js 156](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L156)

The child may have counted perfectly and still need to connect a count to a percentage. Recounting alone does little for that difficulty. Refer back to the visible example, leaving skip-counting for requested help.

**Try** Check the stars, including the new ones. Look at the percent in the Before example. Want a hint?

### 132 · Missing counts

> How many gold stars do you see? / How many cards are there in all?

**Keep** · clear · useful · [chance-lesson.js 161-162](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L161)

Each question names the missing quantity and selects its box. No work is taken away. Keep these as the first questions too.

### 133 · Wrong Gold or wrong Total

> Try Gold again. Count just the stars. / Try Total again. Count both rows. Type the whole number.

**Revise** · clear · useful · [chance-lesson.js 163,166-167](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L163)

Different prompts separate part and whole. A wrong total is cleared while marks and the gold count stay. “Whole number” might sound like a new maths term. Keep the two distinct cues. Clarify total entry without naming the answer.

**Try** Count every card in both rows. Enter that number in Total.

### 134 · Requested hints

> 1 out of 10 is 10%. Count by tens for the gold stars. / Count stars for Gold. Count both rows for Total.

**Keep** · clear · useful · [chance-lesson.js 187-188](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/chance-lesson.js#L187)

Both offer a method without giving the running count. The second-step hint helps a child transfer the example to a changed tray. Keep the hints on request. Record whether the child used one before interpreting success.

### 135 · Engine job log and legacy matches

> Engine Plugs / Alien Artifacts / count sockets by shape / Heat Scan / Alien Species / Make a bar graph and compare two quantities / Star Map / Add cooling costs and choose a route within a limit

**Unused** · clear · useful · [shield-award.js 4,6,8](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/shield-award.js#L4)

These are log or migration fields. The child sees the specific reason for each card. These skills and old titles stay hidden. Keep the historic titles out of the card explanation.

### 136 · Engine plug card, reveal and book

> For matching every plug to a socket in Engine Bay.

**Keep** · clear · inviting · [shield-award.js 5](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/shield-award.js#L5)

An exact physical achievement distinguishes this card from another earned beside the same engine. Keep the job and place.

### 137 · Heat Scan card, reveal and book

> For finding the hottest pipe and cooling the engine in Engine Bay.

**Keep** · clear · inviting · [shield-award.js 7](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/shield-award.js#L7)

It connects the comparison to the outcome and makes no extra demand to double the drops. Keep both the decision and the effect.

### 138 · Star Map card, reveal and book

> For keeping the engine cool on all three Star Map flights in the Survey Room.

**Keep** · clear · inviting · [shield-award.js 9](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/shield-award.js#L9)

A learner can remember why three flights earned one card and why the Engine task happened elsewhere. Keep the three flights together.

### 139 · Shield log entries

> Shield Calibration / Balance and share energy equally / Asteroid Field / Count cells and match rows and columns / Energy Grid / Share cells equally and compare the change

**Unused** · clear · useful · [shield-award.js 37,39,41](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/shield-award.js#L37)

The technical titles and skill labels are stored as evidence. They do not describe the reward to a child. Use the individual why lines for the actual guest.

### 140 · Shuttle repair card, reveal and book

> For repairing Shuttle 3’s shield at the Arrival Dock.

**Keep** · clear · inviting · [shield-award.js 38](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/shield-award.js#L38)

The named ship distinguishes a rescue from upgrading the player’s own hull. No additional test is claimed. Keep the named ship and location.

### 141 · Asteroid Field card, reveal and book

> For stopping all four waves in the Asteroid Field in Shield Bay.

**Revise** · clear · inviting · [shield-award.js 40](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/shield-award.js#L40)

The four waves explain why one card comes after a set. The two location phrases sound slightly crowded. Keep the four waves and simplify the ending.

**Try** For stopping all four waves of rocks in Shield Bay.

### 142 · Energy Grid card, reveal and book

> For restoring backup power to the Energy Grid in Shield Bay.

**Keep** · clear · inviting · [shield-award.js 42](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/shield-award.js#L42)

This points to the first grid. It does not require redoing the extra cargo job to keep the prize. Keep the practical success and room.

### 143 · Evidence log outcomes

> Completed / after {n} correction or corrections / help opened / example opened

**Unused** · clear · useful · [shield-award.js 70,76-78](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/shield-award.js#L70)

Evidence flags do not appear in this guest’s card explanation. They must not be mistaken for a pupil-facing judgement. Keep help and attempts separate from the child’s reward.

### 144 · Old reasons, only if a prior saved card already has this text

> For the {oldTitle or what} task, in the {Shield or Engine} Bay.

**Verify** · conflicts · flat · [shield-award.js 92-93](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/shield-award.js#L92)

The assembled string checks for duplicate old cards. It is never awarded afresh. If carried in, it could still say Alien Artifacts, Alien Species or give a wrong room. Check an older supported save in My cards. Preserve ownership and use the current reason when a historical task is known.

**Try** For matching every plug to a socket in Engine Bay. / For repairing Shuttle 3’s shield at the Arrival Dock.

### 145 · Saved part before naming

> your ship

**Keep** · clear · useful · [shield-award.js 136](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/shield-award.js#L136)

This works with “For” and “to” when a child chooses Later. It keeps naming optional. Keep a fallback and recheck it at the beginning of dock sentences.

### 146 · More, My cards overview

> Your cards: {n} / common / rare / epic / {card name}

**Revise** · unclear · useful · [KIS-Cadet.html 2843,4720](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L2843)

The row counts every copy, even a waiting reward, while the book counts different opened cards. It can expose a waiting card’s name before the surprise. Label all copies and show a face-down tile for a waiting reward.

**Try** {n} cards in all, including copies / New card waiting

### 147 · More, My cards with a collection

> Open my card book / Read each card, and see what it does.

**Revise** · clear · inviting · [KIS-Cadet.html 4720,4726](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L4720)

There is one real route to the large readable cards. The small previews in the menu are static. Keep the direct button. Tell the child what to tap in the book.

**Try** Open my card book / In the book, tap a card to see what it does.

### 148 · More, My cards before earning any

> Finish an Engine or Shield task to earn a battle card. You can find cards in secret places too.

**Revise** · clear · inviting · [KIS-Cadet.html 4721](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L4721)

The child can start with either course or discover a surprise. No location is spoiled. The guest lets children collect and inspect cards only. Keep the two real courses and mystery. Set expectations for battles.

**Try** Finish an Engine or Shield task to earn a battle card. You can find secret cards too. Today you can collect them and see what they do.

### 149 · Inherited practice credit panel

> Practice credits / whole / quarters / Turn in / Are you sure? Tap again

**Unused** · unclear · flat · [KIS-Cadet.html 4723-4725](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L4723)

The guest offers no credit-earning belts or battles. These labels do not appear for a fresh KIS cadet. Exclude them from earning advice.

### 150 · Inherited fallback or old station reward

> For your work. / For {what}. / For the {task} task, in the {bay}.

**Unused** · unclear · flat · [KIS-Cadet.html 9414,9420-9421](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9414)

Both discovery awards have explicit reasons and course cards use their own reports. The generic station helper cannot explain any new KIS card. Keep the specific reasons attached to each activity.

### 151 · Source of card names and effects

> {carddata in the embedded battle page}

**Keep** · clear · useful · [KIS-Cadet.html 9221-9223,9393,9411](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9221)

The guest reads the catalogue embedded on line 9219. All 95 card records match the readable copy at 8404–8498. Discovery rewards can reach the full pool, including cards excluded from the starter pack. Use the matching per-card lines below for exact wording. Only name, badge, type or symbol, effect, rarity and ID are on the face.

### 152 · Battle card face and accessible description

> ATTACK / DEFENCE / REPAIR / SPY / GUARD / DODGE / COMMON / RARE / EPIC / {name, badge, effect, ID}

**Keep** · clear · useful · [KIS-Cadet.html 8574-8579,8582,8698,8701,8705-8706,8708-8709,8711](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8574)

A spoken name, type, rarity and full effect repeat the useful face information without requiring a tiny badge or code. Type and rarity also work without colour. Keep the spoken effect. Leave short reference IDs secondary.

### 153 · Unused type properties

> Needs your Weapons System / Needs your Shield Generator / Needs your Power Module / Gets past the Main Shield / Stops a Spy card / Makes one part Level 2

**Unused** · unclear · useful · [KIS-Cadet.html 8574-8580](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8574)

The card renderer reads the type name and uses a separate explanation beside it. It never reads these requirements to a child. Do not rely on these to explain equipment or rules.

### 154 · Expanded card help for attack, Spy and Guard

> An attack card. In a battle, it makes your ship hit harder. / A Spy card… sneaks past the other ship’s shield. / A Guard card… stops a Spy card.

**Keep** · clear · useful · [KIS-Cadet.html 8765,8769-8770](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8765)

A future use helps the child understand the prize. Spy and Guard have complementary jobs even if acquired in reverse order. Keep the action in ordinary language beside the number.

### 155 · Expanded defence help

> A defence card. In a battle, it keeps your ship safe from an attack.

**Revise** · unclear · useful · [KIS-Cadet.html 8766](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8766)

Many cards block only part of a hit or rebuild a shield. A promise of safety sounds absolute. Use a conditional effect suitable for both types.

**Try** A defence card can block some damage or help your shield recover.

### 156 · Expanded dodge help

> A dodge card. In a battle, the other ship’s attack misses you.

**Revise** · conflicts · useful · [KIS-Cadet.html 8767](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8767)

Wormhole Zip, Triple Illusion, Trap Net and Shadow Cloak have exceptions. This blanket summary can undo a child’s careful reading of the card. Point to the condition and keep the individual rule.

**Try** A dodge card can make an attack miss. Check when it works.

### 157 · Expanded repair help

> A repair card. In a battle, it fixes the parts of your ship.

**Revise** · unclear · useful · [KIS-Cadet.html 8768](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8768)

The description fits most repairs but Drift moves points between parts and Revival brings lost parts back. Use a common idea broad enough for moving points.

**Try** A repair card helps you look after your ship’s parts in a battle.

### 158 · Expanded reward and book detail

> Common card / Rare card / Epic card / What it does

**Keep** · clear · useful · [KIS-Cadet.html 8774,9016-9019](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8774)

The same rarity and name appear on the face. A separate explanation makes a tiny card readable and gives a reason to inspect it. Keep the larger text and effect heading.

### 159 · Common duplicate

> A spare is good for a battle with your own cards: both can go in your deck.

**Revise** · unclear · useful · [KIS-Cadet.html 8778](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8778)

A spare gives a repeat prize some value. “Deck” is unexplained here and a child cannot set up a battle in this guest. Make future use explicit and explain the deck.

**Try** You have a spare! In a future battle, you could put both copies in your deck, the cards you play with.

### 160 · Rare or epic duplicate

> A spare is good for a challenge battle. If you put one up and lose it, you still have the other.

**Revise** · conflicts · flat · [KIS-Cadet.html 8779-8780](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8779)

“Put one up” assumes a betting rule. This child cannot enter a challenge or lose a card here. It can make an earned reward feel unsafe. Reassure the child about both copies in this guest. Explain stakes when a real challenge is offered.

**Try** You have a spare! Both copies are in your card book.

### 161 · Card back

> GALAXY / MATH QUEST

**Keep** · clear · inviting · [KIS-Cadet.html 8920](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8920)

The familiar back keeps the card hidden for a moment. Waiting cards have separate spoken instructions. Keep the back decorative.

### 162 · Card reveal and re-reading, including duplicates

> Why you got it / How you got it / You have {n} of this card.

**Keep** · clear · inviting · [KIS-Cadet.html 9020,9175](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9020)

Reopening the book joins different reasons for the same card. A duplicate can preserve two distinct achievements without repeating one explanation. Keep every distinct reason and the number of copies.

### 163 · Read to me during reveal or in the book

> Read to me / A new card! / My cards · {n} of {total} / What it does / Why you got it

**Redesign** · conflicts · useful · [KIS-Cadet.html 9016-9022,9032,9082,9180](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9016)

The speech string uses textContent from adjacent elements with no intervening space. It can read “Spark ShotCommon cardWhat it doesAdd…” and fail to remove the opening label. A listener loses the boundaries that make the card readable. Build speech from separate fields with sentence pauses. Listen to a duplicate with two reasons on a device.

**Try** Spark Shot. Common card. Add 5 to your attack this round. You earned this card for matching every plug to a socket in Engine Bay.

### 164 · Reward waiting and acknowledgement

> Read… / Read to me / Add to my cards

**Revise** · unclear · useful · [KIS-Cadet.html 9062,9065,9079-9081](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9062)

A disabled “Read…” next to a working reading button can look like two speech controls. The card is already saved. Acknowledging it moves it out of waiting. Keep the reading pause, the real speech action and one clear acknowledgement.

**Try** Take a look… / Read to me / Add to my cards

### 165 · Reveal and book totals

> Cards found: {n} of 95 / My cards

**Redesign** · unclear · flat · [KIS-Cadet.html 9068-9069,9076,9142](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9068)

The reveal counts distinct saved IDs, even ones still waiting. The book counts distinct opened IDs. Six tasks and two discoveries cannot fill 95 spaces in a fresh visit. Make the wider collection separate from today’s goals and align counts of waiting cards.

**Try** {n} different cards collected / The full set has 95 cards. You can find some of them at KIS.

### 166 · First copy and second or later copy

> A new card! / A double! / You already have this card. Now you have {n}.

**Revise** · unclear · inviting · [KIS-Cadet.html 9076-9077](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9076)

The surprise is clear and duplicates are counted. “Double” becomes odd if the same card arrives a third time from discoveries and training. Use a label valid for any repeat and preserve the count.

**Try** A new card! / Another copy! Now you have {n}.

### 167 · Book section labels, counts and jumps

> Common / Rare / Epic / {n} of {45, 40 or 10}

**Keep** · clear · useful · [KIS-Cadet.html 9126,9149,9161](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9126)

A child can jump to the matching group without scrolling through all 95. The same words recur on card faces. Keep the three navigation labels and per-group totals.

### 168 · Owned tiles

> {name}, {n} of them / ×{n} / New

**Revise** · unclear · useful · [KIS-Cadet.html 9132-9133](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9132)

Copies appear on one tile and the spoken number helps. New marks the last item in collection order among the opened cards, even on another visit, and is absent from the button name. Use a lasting label and include it in the accessible name.

**Try** Latest card / {name}, {n} copies

### 169 · Book, empty places and tap response

> ? / Not found yet / Still to find: {n} / That card is not found yet. Tasks, secrets and quests give cards.

**Redesign** · conflicts · flat · [KIS-Cadet.html 9134,9136,9167](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9134)

It suggests any activity or quest can earn cards. Most practice jobs give none and the full catalogue cannot be completed in this guest. Many identical buttons repeat the same message. Name only the actual earning routes. Keep undiscovered cards secret and consider one help button per section.

**Try** You haven’t found this card yet. Engine and Shield tasks earn cards. You might find a surprise while you explore.

### 170 · Waiting section and unopened tile

> Waiting for you / New! Tap it / A new card is waiting. Tap to see it.

**Keep** · clear · inviting · [KIS-Cadet.html 9137,9144](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9137)

A saved unseen reward can be found before its automatic reveal and opened from the book. The spoken instruction makes the back meaningful. Keep the familiar card back and direct invitation.

### 171 · Book, browsing and exits

> Tap a card to read it. / Close my cards / My cards · {n} of {owned kinds} / Back to my cards / ‹ Before / The card before / Next › / The next card

**Keep** · clear · useful · [KIS-Cadet.html 9161-9162,9175,9177-9178](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9161)

Close leaves the book. Back restores the shelf. Before and Next cycle through different owned cards only and disappear for a single card. Keep the two levels of return and card-by-card navigation.

### 172 · Empty book fallback

> No cards yet. Finish a task to earn your first card.

**Unused** · conflicts · flat · [KIS-Cadet.html 9143](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9143)

The button to open this book requires a card. An empty fresh player sees the more accurate menu message at 4721. Keep the Engine and Shield restriction if the book ever opens empty.

### 173 · Other catalogue sections

> UPGRADE / Upgrade card / Upgrades / A ship part. HP is how much damage it can take. AP is how much it adds to your ship’s attack. / Ship parts

**Unused** · clear · useful · [KIS-Cadet.html 8580,8710,8715,8718,8720,8722-8726,8771-8772,8942-8943,9153,9156](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8580)

KIS saves the fitted reactor and shield separately. Both course and discovery awards add battle cards only. These sections cannot teach a child the point system here. Explain HP and AP before the coach decision.

### 174 · Historic or unrecognised cards

> one of the first cards / from before the new set. / It has no battle words yet. / A card / First cards / Other cards

**Verify** · unclear · flat · [KIS-Cadet.html 8925,8927,8929-8930,8932-8933,8940-8941,9146](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8925)

Only legacy or unknown records can display these fallback descriptions. No fresh KIS reward creates one. Check a supported old save before treating these as reachable.

### 175 · Possible historic pack swap

> The cards are new! Each of your old cards is a new card now, of the same kind. / New cards / Card {n}, face down. Tap to turn it. / Tap each card to turn it over. / Turn them all / Tap a card to read it. / Add them to my cards / Card {n} of {total} / Back to the cards / Read to me

**Verify** · unclear · useful · [KIS-Cadet.html 9092,9094,9096,9101-9102,9105-9106,9428-9429](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9092)

Requires a saved card without an ID. The guest creates identified cards. The opening line says little about what was kept, and Turn them all does not replace each spoken face-down label. Check whether an older cadet slot can trigger migration. If so, update every turned label and explain what survived.

**Try** Your cards have new names and pictures. Each one keeps its old kind. Tap a card to turn it over.

### 176 · Loss notice from challenge battles

> A card leaves your book / You put it up in a challenge battle, and lost. / What happened / Goes to your classmate / You still have {n} of this card. / Its place in your book is empty again. / You can find it again. / Read… / Read to me / OK

**Unused** · unclear · flat · [KIS-Cadet.html 9116-9117,9119-9120](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L9116)

No challenge battle or transfer is offered here. A duplicate warning may still imply loss. Keep loss language off the guest reward path.

### 177 · Attack cards A01–A08

> Spark Shot +5 / Comet Jab +6 / Odd Rocket +7 / Even Beam +8 / Nine-Star Burst +9 / Tens Torpedo +10 / Voltara Bolt +15 / Twin Tens +20 / Add {n} to your attack this round.

**Keep** · clear · inviting · [KIS-Cadet.html 8404-8411](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8404)

The lively names and badges invite counting. Each effect says exactly what increases and how long it lasts. Odd, Even and Twin Tens reward noticing a pattern. Keep the number and “this round” together.

### 178 · Attack cards A13–A17, A19–A23

> Pebble Popper +4 / Eleven Sparks +11 / Dozen Darts +12 / Thirteen Zaps +13 / Double-Seven Ray +14 / Clockwork Cannon +16 / Xylophora Thorn +18 / Two-Dozen Blast +24 / Quarter Cannon +25 / Triple-Ten Strike +30 / Add {n} to your attack this round.

**Keep** · clear · inviting · [KIS-Cadet.html 8451-8455,8457-8461](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8451)

The badge lets the child check a dozen or repeated group. Even if Xylophora is unfamiliar or “Quarter” lacks a whole, the effect states the actual number. Keep the fixed values and round limit. Treat the titles as flavour.

### 179 · Attack cards A09, A18, A24

> All Hands Fire 5× / Patrol Pop 2× / Fleet Flash 4× / Count your working parts. Add {n} for each one.

**Revise** · unclear · inviting · [KIS-Cadet.html 8412,8456,8462](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8412)

The multiplier gives a reason to count. A new player can mistake installed parts on the dock for working parts during a battle. “Add” has no stated target. Name the target and when the count applies.

**Try** In battle, count the parts that still work. Add {n} to your attack for each one.

### 180 · Attack cards A10, A27

> Hit and Hide +10 / Duck and Jab +5 / Add {n} to your attack. Block {10 or 15}. A broken shield comes back with {10 or 15} HP.

**Revise** · unclear · inviting · [KIS-Cadet.html 8413,8465](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8413)

Two effects make an appealing trick. The badge only covers attack. “Block 15” lacks an object and HP can precede any visit to the case. Keep both values distinct and supply a nearby key for points.

**Try** Add {n} to your attack. Block {m} damage. If your shield was broken, it comes back with {m} HP.

### 181 · Attack cards A11, A12

> Doubling Drive ×2 / Double your ship's AP for this attack. / Hundred Cannon 100s / Round your ship's AP up to the next hundred for this attack.

**Revise** · unclear · inviting · [KIS-Cadet.html 8414-8415](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8414)

These unusually strong moves reward maths. AP may first appear on a secret card before a single display. The upward direction matters. Spell out attack points the first time, keeping the operation and its limit.

**Try** Double your ship’s attack points for this attack. / Round your ship’s attack points up to the next hundred for this attack.

### 182 · Attack cards A25–A26

> Fix and Fire +10 / Rally Cry +5 / Add {n} to your attack. Repair 5 HP on one working part. / Repair 2 HP on every working part.

**Keep** · clear · inviting · [KIS-Cadet.html 8463-8464](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8463)

Repairing one part versus every part gives the two cards different value. The attack badge alone would miss that benefit. Keep both clauses and provide the common HP explanation on the detail page.

### 183 · Block cards D01–D07, D13–D16, D20–D21

> Dust Screen −8 / Ten-Tile Wall −10 / Dozen Deflector −12 / Double-Seven Wall −14 / Subtraction Shield −15 / Meteor Net −20 / Quarter Wall −25 / Foil Screen −6 / Cloud Cover −9 / Moon Rock Wall −11 / Ice Crystal Wall −13 / Rock Shell −18 / Triple-Ten Wall −30 / Block {n} of the attack on you. A broken shield comes back with {n} HP.

**Revise** · unclear · useful · [KIS-Cadet.html 8416-8422,8466-8469,8473-8474](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8416)

A minus sign on a prize can look like harm to the learner. “Block 8 of the attack on you” omits what is counted. The same value also restores a shield. Specify damage and keep the matching recovery number.

**Try** Block {n} points of damage. If your shield is broken, it comes back with {n} HP.

### 184 · Block and repair D08, D26

> Patch and Block −15 / Hold and Heal −10 / Block {n}. A broken shield comes back with {n} HP. / Repair 5 HP on one working part. / Repair 2 HP on every working part.

**Revise** · unclear · inviting · [KIS-Cadet.html 8423,8479](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8423)

The first number affects the shield and the last affects one or all working parts. Telegraphic verbs make those three effects hard to separate. Name the blocked damage first. Keep the distinct repair lines.

**Try** Block {n} damage. A broken shield returns with {n} HP. Then repair {5 HP on one working part or 2 HP on each working part}.

### 185 · Cards in hand D10, D17

> Card Wall 4× / Card Fence 3× / Block {n} for each other card in your hand. A broken shield comes back with that many HP.

**Revise** · unclear · inviting · [KIS-Cadet.html 8424,8470](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8424)

“Other” correctly excludes this card. “That many” could mean the number of cards, the multiplier or the product. A child has a collection but no hand here. Keep the grouping and identify the result used twice.

**Try** Block {n} damage for each other card in your hand. A broken shield gets back as many HP as the total you worked out.

### 186 · Dodge D09

> Vanishing Act 0 / No attack hits you this round. A Spy still can. You still fire.

**Keep** · clear · inviting · [KIS-Cadet.html 8425](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8425)

The quick surprise preserves one exception and the child’s own action. A zero means avoiding damage from the attack. Keep the Spy exception beside the dramatic opening.

### 187 · Dodge D11–D12

> Wormhole Zip, zip / The enemy's attack misses you. A rare or epic card can still hit. / Triple Illusion, miss / Three ships fool the enemy: it misses. An epic card can still hit. / You still fire.

**Keep** · clear · inviting · [KIS-Cadet.html 8426-8427](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8426)

The two tricks have different limits. Each names an exception and retains a turn. The generic dodge description contradicts both. Preserve the individual exceptions and soften the category summary.

### 188 · Discovery pool, dodge D28

> Trap Net, net / Enemy plays an attack card? It misses you. You fire its hit back. If not, you do not fire.

**Revise** · unclear · inviting · [KIS-Cadet.html 8497](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8497)

Turning an attack back is fun, but the final “If not” reaches back across several short sentences. The effect only happens against an attack card. Name both conditions and the returned hit.

**Try** If the other ship plays an attack card, its shot misses you and bounces back at it. Otherwise, you don’t fire.

### 189 · Discovery pool, dodge D29

> Shadow Cloak 40+ / Hit of 40 or more? It misses you. Add 10 to your attack. Less? You do not fire.

**Revise** · unclear · inviting · [KIS-Cadet.html 8498](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8498)

The threshold is an interesting risk. “Less?” follows 10, so it can point to the wrong number. Repeat the boundary in the second case.

**Try** If a hit is 40 or more, it misses you. Add 10 to your attack. If the hit is under 40, you don’t fire.

### 190 · Shield repair R05, R07, R12, D18–D19, D22–D23

> Shield Spark +10 / Dome Top-Up +15 / Quarter Dome +25 / Bubble Patch +8 / Glow Coat +12 / Halo Ring +20 / Star Dome +30 / Add {n} HP to your Main Shield. A broken shield comes back.

**Revise** · unclear · useful · [KIS-Cadet.html 8432,8434,8439,8471-8472,8475-8476](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8432)

Magic names and a positive badge promise recovery. A new child may confuse Main Shield, the Shield Generator and Shuttle 3’s shield. There is no battle here to demonstrate them. Anchor the effect in a battle and explain HP beside the card.

**Try** In battle, add {n} health points to your ship’s main shield. This works even if it broke.

### 191 · Shield repair R06, D24

> Nano Shield 3× / Card Castle 5× / Add {n} shield HP for each other card in your hand. A broken shield comes back.

**Revise** · unclear · inviting · [KIS-Cadet.html 8433,8477](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8433)

An appealing chance to use equal groups. The child sees a book here, so “hand” has no immediate example. Explain a hand when the card is read. Leave the product to the child.

**Try** Your hand is the cards you hold in a battle. Add {n} shield HP for each other card in your hand. A broken shield comes back.

### 192 · Shield and part repair D25

> Shell and Mend +10 / Main Shield +10. A broken shield comes back. Repair 5 HP on a working part.

**Revise** · unclear · useful · [KIS-Cadet.html 8478](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8478)

Two different targets share one badge. “Main Shield +10” reads like a label with no unit or action. Give each target its own complete instruction.

**Try** Add 10 HP to your main shield, even if it broke. Repair 5 HP on one working part.

### 193 · Full shield recovery R15, D27

> Shield Reborn 100 / Your Main Shield goes back to full: 100 HP. / Star Harbour 100 / Main Shield to 100. / A broken shield comes back. / All working parts to full HP.

**Revise** · unclear · inviting · [KIS-Cadet.html 8442,8480](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8442)

Both offer a full shield and only Star Harbour restores working parts too. The second card uses fragments and its badge hides the extra benefit. Keep the shield total. Add the second sentence for Star Harbour alone.

**Try** Restore your main shield to 100 HP, even if it broke. / Star Harbour also brings every working part back to full health.

### 194 · Single-part repairs R01–R04, R16–R18, R23–R24

> Quick Patch +6 / Hull Tape +8 / Repair Bot +10 / Dozen Bolts +12 / Gum Patch +5 / Seven Stitches +7 / Wrench Spin +9 / Mega Mend +15 / Star Mechanic +20 / Repair {n} HP on one of your working parts.

**Keep** · clear · inviting · [KIS-Cadet.html 8428-8431,8481-8483,8488-8489](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8428)

The fix-it names suit a cadet who has helped repair a ship. The badge and sentence agree, and “working” limits the target. Keep the single target and give an HP key with first card help.

### 195 · All-part repairs R09, R19–R20, R26

> Fix-It Fleet +5 / Bolt Beetles +2 / Helper Drones +3 / Robot Crew +4 / Repair {n} HP on every one of your working parts.

**Keep** · clear · inviting · [KIS-Cadet.html 8436,8484-8485,8491](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8436)

Group names fit a team working on all parts. “Every one” tells a reader that the badge is per part. Keep the distinction from sharing a fixed total.

### 196 · Shared repairs R08, R21, R25

> Meteor Mend +20 / Patch Pack +10 / Comet Quilt +25 / Share {n} HP between your working parts, any way you like.

**Keep** · clear · inviting · [KIS-Cadet.html 8435,8486,8490](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8435)

The child controls the split. A single total gives a different choice from adding the same amount everywhere. Keep the freedom to share unequally.

### 197 · Transfers R11 and R22

> Galactic Drift 10 / Little Drift 5 / Move up to {n} HP from one working part to another.

**Keep** · clear · inviting · [KIS-Cadet.html 8438,8487](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8438)

“Up to” gives a choice and the source and destination make sense. A plain number on the badge fits moving points. Keep both working parts and the maximum explicit.

### 198 · Rounding R10

> Rounding Rover 10s / Round each damaged part up to a ten. A part already on a ten stays. Never past full HP.

**Revise** · unclear · inviting · [KIS-Cadet.html 8437](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8437)

Rounding up deserves its own rule. “On a ten” is unfamiliar and the number to round is the part’s health score. Name the quantity and preserve both exceptions.

**Try** Round each damaged part’s HP up to a number ending in 0. If it already ends in 0, leave it. Stop at full health.

### 199 · Restoration R13 and R27

> Stellar Revival +5 / Bring back one lost part. It returns with 5 HP. / Comeback Crew +5 / Bring back every lost part. Each one returns with 5 HP.

**Keep** · clear · inviting · [KIS-Cadet.html 8440,8492](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8440)

A child can distinguish one rescue from an entire crew’s effect. These are lost parts, unlike the working parts on other repairs. Preserve one versus every. Identify battle effects as future play.

### 200 · Full repair R14

> Repair Bay, full / Repair every working part to full HP.

**Keep** · clear · inviting · [KIS-Cadet.html 8441](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8441)

The word badge fits a benefit that varies per part. “Working” keeps this distinct from reviving a lost part. Keep the limit and place HP help near the first reading.

### 201 · One target S01, S02, S04, S11

> Probe Drone 3 / Sneak Circuit 4 / Databa Hacker 6 / Night Owl 7 / Spy! {n} damage to one enemy part. You choose it.

**Revise** · unclear · inviting · [KIS-Cadet.html 8443-8444,8446,8496](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8443)

The player picks the target, which is a real strategic hook. “3 damage” reads like shorthand and can sound unfinished aloud. Keep the choice and make the damage a complete action.

**Try** Spy! Choose one part on the other ship. It takes {n} points of damage.

### 202 · Multiple chosen targets S03, S05, S06, S08–S10

> Twin Probes 2+2 / Double Agent 4+4 / Triple Tap 3×3 / Tick Bug 1×3 / Shadow Pair 3+3 / Dust Mites 2×3 / Spy! {n} damage to each of {two or three} enemy parts. You choose them.

**Revise** · unclear · inviting · [KIS-Cadet.html 8445,8447-8448,8493-8495](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8445)

The badges switch between addition and multiplication. The effect makes the number of targets clearer than the badge. A natural sentence can preserve that distinction. Put number of targets first, then damage per target.

**Try** Spy! Choose {two or three} parts on the other ship. Each takes {n} points of damage.

### 203 · All targets S07

> Five-Part Swarm 4×5 / Spy! 4 damage to every enemy part.

**Revise** · unclear · inviting · [KIS-Cadet.html 8449](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8449)

The name links five parts to the swarm and no selection is needed. The abbreviated action is harder to read aloud. Use a complete sentence and keep “every”.

**Try** Spy! Every part on the other ship takes 4 points of damage.

### 204 · Guard G01

> Station Guard, stop / Stops a Spy. The Spy card does nothing.

**Keep** · clear · inviting · [KIS-Cadet.html 8450](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L8450)

The simple counter gives value to a card without a number. The second sentence explains the effect even to a new reader. Keep the named counter and the stop badge.
