# KIS opening through a Grade 3 English learner’s eyes

Editorial review of the 1024-pixel opening and dock images against the current scripts, including the revised pages 3–4. These are reading risks inferred from the game. No pupil was observed.

**Keep** the illustrated Earth problems, the definition of “cadet” and Jo’s promise that next time the child will fly. The orange ship is easy to recognise from page 5 through naming and the dock. “Brave Wren” stays on its side on return. The choices have consequences a child can point to. Sal remembers the topic, both clues remain available after “Maybe later”, and the child can change the note. “I see green dots” appears only after tilting the jar. Sam’s “My tummy is still on the shuttle!” gives another beginner a funny reason to talk.

## Three small edits

1. **Give Sal a role and a meeting place.** Page 3 in `connected/opening.js` introduces Sal through a possessive. Page 4 says “Call me” while the dock offers “Call Control”. The actual contact starts at the Survey Room jar in `connected/layout.js` and `discoveries/story.js` (`fieldReport`). Try “Kids ask questions grown-ups sometimes miss. Sal is an explorer. Look at Sal’s photo. What would you like to ask about?” Then “Sal says, ‘I’ll show you the hill. Find my jar in the Survey Room!’” Use “water” for the other choice. Both leave the discovery to the child.
2. **Keep Jo’s welcome when a name is chosen.** In `kisNames`, the naming message follows `kisReady`. Both 1024-painted and 1024-dock show only “You name your ship Brave Wren.” The child who names the ship loses Jo’s invitation. For the first naming only, combine them in one message. “You name your ship Brave Wren. Jo says, ‘You choose where to start. I’m here if you need me.’” Use the chosen name and keep the existing Later path.
3. **Identify the ship being helped.** The only ship visible at the dock is the child’s. Tapping it leads to a repair via the pad under it. In `connected/arrival.js` (`inspectPad`), try “A rock hit another ship, Shuttle 3. Can you use this pad to fix its shield? One day you may need to fix yours.” This separates a rescue from adding a part to the child’s own ship.
