# KIS room check · 26 December 2026

[Phone PDF](KIS-audit.pdf) · [Original brief](../../CODEX_CHECK.md) · [KIS history](../README.md)

**Five open findings.** Start with the Firefly sum, the Bag and the Actions menu. Keep the walking changes. This audit covers the game at `d7e1e70a`, unchanged at `fd1e4534`. No fixes or release decisions are included.

## 1. Firefly shows a false sum
**Arrival Dock · 820 × 1180 · Confirmed.** Help Jo repair the Firefly. At Shield power (65 to 95), try **20 → Get energy**. The feedback correctly says 85, but **65 + 20 = 95** stays on screen. The class shield task clears a wrong answer. Show 85 as the result and keep 95 as the goal.

![Firefly shows both 85 and 95. The class game clears the answer.](pictures/firefly.jpg)

## 2. Actions says the Bag is empty
**Old Store · 1180 × 745 · Confirmed twice.** Take the paper bird and a copy of the crew photo. Open **Actions**, then **Bag**. Both items are safe despite the empty message. Tally lists the handbook straight away. Make both views show the same items.

![Actions says empty, Bag holds two items, and Tally lists its handbook.](pictures/inventory.jpg)

## 3. The menu hides the chair
**Navigation Bay · 1180 × 745 · Confirmed.** Before touching the chair, choose **Actions → Sit**. The menu covers it. **Close** cancels Sit. Tapping the chair directly works. Fold the menu after choosing an action, as Tally does.

![KIS hides the chair until Close. Tally keeps the action ready with the room visible.](pictures/actions.jpg)

## 4. Boots land on the wall
**Shield Bay · 1180 × 745 · Confirmed twice.** Tap above the planet poster at (220, 65). The cadet stands on the blue trim but can walk away. Match the floor to the painted edge, as in Tally. In Dining, the booth also looks small beside Lou. That’s a judgment call.

![Boots on the wall trim and Lou beside the booth.](pictures/shield-wall.jpg)

## 5. Pip’s cupboard ignores his card
**Engine Bay · 1180 × 745 · Confirmed.** Fetch Pip’s card from the moon locker. Choose **Bag → card → Use** and tap the red cupboard slot. The card goes straight back. Pip needs to receive it himself. Explain the failed attempt as Tally’s locker does, without revealing the solution.

![Pip’s cupboard and the response to using his card on the slot.](pictures/pip-card.jpg)

## Keep the walk and the discoveries

![Same-scale crops of Tally and KIS at the right doorway, then arrival in Navigation.](pictures/door-comparison.jpg)

- Both walks let me change course. The Dock cadet looks smaller than Tally’s but clears the ship. The Trophy door worked both ways. Dock → Shield took 930 ms under load and 624 ms alone. Check on an iPad before changing the pace.
- Three Shield jobs and Cargo Load gave cards. Reloading restored the Cargo card before the news. The hidden route still leads to the photo with three children and four mugs.
- The Firefly sum and cupboard response predate this room pass. [The room check](https://github.com/christopherfi-dev/galaxy_math_quest/blob/fd1e4534813055f0052476ee7a86257754378253/checks/kis01/revision/tally-tests/same.py) matches 120 functions and allows 16 differences. It misses the two Actions problems. Test those by touch after every build.

**Coverage** · I played both demos, as did two AI testers who saw no code or notes. We also tried 390 × 760 with zoom and reduced motion. 16 of 17 selected checks passed first time. The slow crossing passed on retry. Older saves, classroom confirmations, computer battles and a simulated flight home worked. We played a sample of the 15 jobs and 18 finds by hand. We did not test live multiplayer or play on a physical iPad. No pupils took part.

**For the next review** · Keep the finding numbers above. Record the new commit, screen size and what happened on each retry in the [review log](../../../tally07/REVIEW_LOG.md#open-kis-problems). Link the new screenshots so the originals remain available for comparison.

[codex/tally-build-07 · fd1e4534](https://github.com/christopherfi-dev/galaxy_math_quest/commit/fd1e4534813055f0052476ee7a86257754378253) · [Tally rules](https://github.com/christopherfi-dev/galaxy_math_quest/blob/fd1e4534813055f0052476ee7a86257754378253/WORLD_MECHANICS.md) · [Chat total](https://github.com/christopherfi-dev/galaxy_math_quest/blob/fd1e4534813055f0052476ee7a86257754378253/checks/tally07/CONVERSATION.md) · [Chat total 3](https://github.com/christopherfi-dev/galaxy_math_quest/blob/fd1e4534813055f0052476ee7a86257754378253/checks/kis01/direction/CONVERSATION.md) · [Plan](https://github.com/christopherfi-dev/galaxy_math_quest/blob/fd1e4534813055f0052476ee7a86257754378253/checks/kis01/ROADMAP.md)
