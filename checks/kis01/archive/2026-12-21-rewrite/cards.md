# KIS cards · Systems self-check · 21 December 2026

[Review rows 140–204](../2026-12-21-text-review/ship.tsv) · [Painted KIS copy](../../connected/card_language.py) · [Focused check](cards_check.py) · [Result](cards.log)

I started at `f15b00c` and checked the catalogue actually read by `GMQBattleOwn.cardList()` in the pinned Tally client. The book reads that embedded page first. Its 95 battle cards match the fallback list. KIS applies copy to the displayed cards only. The battle code itself still uses its original text in several rule descriptions.

## What changes for a cadet

- **52 face descriptions changed, 43 kept.** Card faces, accessible descriptions, the large text and speech use the same effects. “Add 5 for each one” now says what to count and where to add the points. Spy cards distinguish the number of working parts from damage to each one. HP is explained beside cards that use it.
- **Two different outcomes.** “Block 8 of the attack on you. A broken shield comes back with 8 HP” becomes “Block up to 8 points of damage. A broken shield gets 8 HP instead.” In the default rules, `run0` rebuilds a broken shield instead of granting another block. The code counts other cards held, caps repairs at full HP and leaves exact tens and hundreds alone. Shadow Cloak now repeats the 40 boundary and the large text warns that rare and epic attack cards can still hit. The descriptions assume working equipment and the default battle rules.
- **The surprise survives a menu visit.** A waiting card shows a question mark and “New card waiting” in More. The overview counts copies, the reveal counts different saved cards including waiting rewards, and the book counts different opened cards. Those totals are unchanged. The book explains that KIS offers part of the full set. Empty spaces name Engine, Shield and exploration.
- **“A double!” becomes “Another copy!”** A third copy has its own count. The old claim about playing both copies did not hold for a second Spy. There is no challenge wager in this guest. The book keeps separate reasons and speech now puts a pause between the name, rarity, effect, help and reasons.
- **Controls.** The disabled “Read…” becomes “Take a look…”. “Read to me”, “Add to my cards”, “How you got it” and all control IDs stay in place. “Latest” replaces the lasting “New” mark on owned tiles. The accessible tile name includes “copies” and “latest card” when applicable.

## Evidence and limits

Run `python3 cards_check.py path/to/tally.html path/to/KIS-Cadet.html` here. I used the freshly packed painted guest and a synthetic host in Chromium. All 95 SVG effects fit the checked text area and agreed with the accessible and expanded text. The three rarity pools remained 45, 40 and 10. The script compares the original catalogue, battle, drawing, starter and animation blocks. It exercises two waiting cards, a third copy, two acknowledgements, the empty space message and the speech strings on reveal and return.

This is isolated UI evidence. It does not test live battles, pronunciation, iPad layout or pupil understanding. A single help control for many empty spaces would change navigation and remains a design question. Legacy swaps, loss notices, practice credits and unknown cards remain outside the current KIS route. Course reasons and saved history in rows 140–145 stay with the award owner. No card names, rewards, saved reasons, teacher records or equipment draws changed here.
