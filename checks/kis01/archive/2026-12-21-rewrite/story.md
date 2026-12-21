# KIS Conversation · Grade 3 · 21 December 2026

Self-review of the painted development guest, starting at f15b00c. [Assignment](assignment.md) and [story review](../2026-12-21-text-review/story.md). KIS-01 and KIS-03 remain open.

- Jo’s “Finish three tasks to earn each part” could promise five parts today. She now names the two available parts, three tasks each and five needed to fly. An installed Engine Core can be tested. When a shield is ready too, Jo distinguishes seeing Rae from adding the saved shield. Jo’s moon-card greeting has its own turn, with ship progress under “More questions”. The child can still refuse, give, receive or leave the card with Jo.
- “A soft light shines through a crack in the floor” sent children looking under the switch. Its little lamp now says “Arrival Dock”. Jo’s dock steps only enter the message after the crate moves. A string can slip off a deep key, never one already collected. A chart explains stars even if there’s nothing left to collect. Plain crates have no cross.
- Kit remembers the suggested seat. Taking string alone leaves an ordinary lunch. Sharing mustard brings an offer to save half, without asking a question the child cannot answer. Sal remembers the latest note in Navigation Bay, plans a later visit and says why one sample cannot establish safety.
- Bea calls the crew over for the timer. Jo distinguishes who held the camera then from who steers now. The copy and accessible print description keep the mug clues. The muddy print asks about the space between waves and hill. Pip’s test light describes plug fit, independent of cooling. Nia separates rack practice from power supplied by the target wall.
- The starting guest already had the moon paper, labelled code field, independent knot route, “Our new photo”, Pip’s lost-tin question and the later gift decision. Kept them. The practice question uses 35 tokens to match the optional mat. It gives no answer and offers a route back to Shuttle 3. No new save fields or reward rules. Room labels, Bag icons, Scout’s topic, opening, packing and shared journeys belong to the Conductor.

## Button changes

| Earlier | Now |
| --- | --- |
| Your first ship? | What was your first ship? |
| How do I fly mine? | How can I fly my ship? |
| How can I help? (Jo) | What about my shield? |
| Voltara (gift) | What should I look for? |
| More (ship) | Shuttle 3 and more |
| Show an example | See a practice question |
| Push | Push the crate |
| Pull it back | Pull the curtain back |
| Can I see? | Can I see your drawing? |
| Whose mugs? | Which mug is yours? |
| What about the light? | What lights up the engine panel? |
| The cannons in Launch Bay? | What else needs testing? |
| Where is it? (Sal) | What did you bring back? / Where did you get the water? |
| Talk to the robot | What happened to your arm? |

## Checks and limits

Run `python3 -B story-check.py KIS-Cadet.html` from this directory with a packed painted guest, Playwright and Chromium. [Focused check](story-check.py) exposes handlers only in a temporary copy. It starts a synthetic cadet via Skip and Later at 390 × 844. The subsequent checks call story functions with selected state, without walking. The 21 checks passed, including “Sparkling Satellite” in both the hull markup and dialog text, missing and incorrect locker entries, both switch orders, lunch states, changing knowledge and unchanged rewards. Node syntax and Git whitespace checks passed. The shared text selectors in check.py, conversations_test.py and cast_test.py need the changes above. The latter invitation assertion in conversations_test.py predates “you’ll be missing”.

No claim about tiny nameplate legibility, speech output, iPad layout, unaided discovery or pupil comprehension. Keep a first-reading check for the moon, the dark steps and what Jo says the child can earn today.
