# Operation Stardust, part 3d: version 120, the end of the road (build note)

The Stardust builder, 1 December 2026. Branch `claude/stardust-build-2026-11-30`. For the main thread's review. It sits on top of 119.

Version 120 finishes Operation Stardust on Tally Station:
- **J13, the map in the beeps** (a card);
- **J15, the crew's scoreboard**, and **the Chief's game of cards**;
- the ends of two trails: **the pull** and **the birthday hunt**;
- **the launch**, **the Engine upgrade**, and a short **landing scene** on Planet Nourish.

Every job on the road is now built. Nothing on Tally Station says "comes soon".

## 1. What a child does now

**J13, the map in the beeps** (Listening Room) [Source: Story §4 job 6 (ending 3, with the crew's place, decision 8); Scope J13]
- **Who asks, and where:** when the star count (J6) is done, Mission Control says: "the station's radio has caught the strange signal again. It has changed. Listen to it, in the Listening Room, by the radio."
- **The finished example first:** the old printout on the wall. An earlier, simpler signal whose dots made a star, with Ravi's rule under it: "First burst: steps across. Second burst: steps up." The first two dots are worked in words.
- **The task fills the picture:** the radio's grid (0 to 10 across and up). The radio has drawn the first dots. The child counts the beeps in the next two pairs of bursts, and taps where each dot goes.
  - The beeps are big (about 18 px), so a child can count them with a finger. The pairs already drawn are one short line each ("6 across, 8 up ✓").
  - A wrong dot shows at once, in red: "That dot doesn't fit the rule: 5 across, 4 up."
- **The end:** the last dot joins the first. The beeps have drawn a planet. Chief Nok: "That is where they are." She turns the telescope: "Water, Cadet. It has water." Mission Control: "Water. Cadet, that could be a home. We'll call it Planet Nourish." A card.
- **The numbers:** 10 dots round a circle, each burst 1 to 9 beeps. The last two dots are new and differ. Checked on 20,000 seeds (check number 5).

**The crew's game, then J15, the scoreboard** (Common Room) [Source: Scope §5a trail 3; J15]
- Without the crew's three cards, the card table says so in the story ("Three seats are waiting").
- With Teo's, Ada's and Ravi's cards: "Put a card at each empty seat." The scoreboard lights up. The child picks the cards up again: they go along, to give back to the crew.
- **J15:** Handbook chapter 2 first (picture graphs with a key). Then the scoreboard: card games won, in stars; one star = 2 or 5 wins. Chief Nok: "Who won more games, me or Teo? By how many?" The child taps a name and types a number.
- **Wrong:** "Ha! Count again." [Source: Scope]. Right: she laughs, and offers a game of cards.

**The Chief's game** [Source: Story decision 12; Marc's battle rules, unchanged; the main thread, 1 December]
- The battle opens: "A game of cards with Chief Nok". The child's own cards and ship; the Chief flies the practice deck. Nothing is won or lost.
- **The first game is free.** A game left half-way waits at the table ("Go on with the game").
- **A rematch uses one practice battle**, counted the same way as the Launch Bay's battles. With none left, she says so.
- The battle code is the battles thread's; the game only calls `GMQBattleOwn.open` with `foe`.

**The pull's end** [Source: Scope §5a trail 4]
- With the pilot's note and the old Voltara page found, the Chief can be shown "the two notes": "Ravi said the pull and the signal come from the same place. Nobody believed him... Tell Mission Control. Use the big screen in the Control Room."
- At the Control Room screen: "Then the pull has been there for years. It isn't chasing ships. It's waiting." A shaded zone, "the pull", appears on the space map beside Galaxy Databa.

**The birthday hunt's end** [Source: Scope §5a trail 1, decision 10 (a)]
- With Ravi's recorder, once J13 is done, the radio offers "Plug in Ravi's recorder". The first signal plays as a strip of 30 bursts.
- **The tally:** how many bursts had 1 beep, 2 beeps, ... 8 beeps. A wrong tally says how many rows are off, and Ravi's tally sheet gives the total ("30 bursts in all") so the child can check [Source: Scope].
- **The bar graph:** the child taps each bar. Only when every bar is set does the picture show: the bars themselves are a ship's hull on the ground (1 to 5 beeps), a gap, and a figure with a waving arm (7 and 8). Chief Nok: "Someone is stranded down there too. The pull isn't an attack, Cadet. It's a call for help."
- **No card yet.** The epic card is still Marc's decision (and the cards thread's). The place for it is marked in the code.

**The launch, the Engine upgrade, and Planet Nourish** [Source: Story §2d, decision 6 (a short scene, then a quest); Marc, 30 November]
- Until the road is done (J2 to J9, J12, J13), the launch console says what is still needed: "Not ready. Needed: fuel, food, a course (the radio's map)", then what is open.
- When it is ready, the doorways and the console's ring lead there. Five pictures follow, each with "Next":
  1. **The Engine:** Chief Nok fits the station's long-trip engine parts to the child's own ship. "Your ship's Engine Core was Standard. Now it is Level 2: HP +4 and AP +3. It stays with your ship in every battle with your own cards." The card U-EC (Booster Upgrade) is added. A child who already owns U-EC gets no second one; the Chief says it is already Level 2.
  2. **Cleared for launch:** Mission Control: "Rooms, fuel, food, and a map. Operation Stardust is go." If the child gave Nok her presents: "Chief Nok tucks a new pencil behind each ear. 'Then let's go and get them.'"
  3. **Launch:** the space doors open (the Hangar's picture changes and stays open).
  4. **Planet Nourish:** the crew run out of the shuttle, waving. "All three well!" If the child carries their cards, the child gives them back. "Who pulled the shuttle down, and why, is a mystery for another day."
  5. **Back at Tally Station:** "Their journey home is the next Databa quest. Operation Stardust is complete."
- No gold card at lift-off [Source: Marc, 29 November].

**Guidance (118) for all of it:** J13, J15 and the launch are open jobs with their rooms. They blink, the doorways lead to them, and Hint, look and the Mission list name them. After the launch, nothing is open, and Hint says: "Operation Stardust is complete: the crew is safe on Planet Nourish..."

**A wrong-answer child** gets three levels of help at the new failure points: J13's dots, J15's name and amount, Ravi's tally and bars.

## 2. Proposals (mine; Marc can change any)

- **After the landing scene, the child is back on Tally Station** [Proposal]. The story says the Chief and the cadet launch in the Stardust; the cadet's own ship waits in the Docking Bay. I read that as: the Stardust brings the cadet back. The crew stays safe on Nourish until the next Databa quest.
- **J13's picture of Planet Nourish is the dots' outline, filled blue for water** [Proposal]. A painted planet could replace it.
- **The pull's zone sits beside Galaxy Databa on the galaxy map** [Proposal]. The game's space map shows galaxies, not points inside them.
- **J15's numbers:** one star = 2 or 5 wins; 2 to 7 stars each [Proposal].
- **The words of the upgrade:** "long-trip engine parts" [Proposal, from the Scope's long-range tank, made an Engine part, as Marc decided].

## 3. Still Marc's (left out)

- **An epic card for Stardust** (the birthday hunt's end). The puzzle and its picture are built; no card is given.
- **J3's drifting days** (already flagged in 114).

## 4. Tests

See `checks/RUN_ALL.md`, version 120.

## 5. Things to look at

- The launch is five panels of words and simple drawings. Pictures from the painted rooms thread could replace the drawings later.
- On a phone, J13's grid is wide and the picture scrolls (as J10 and J11 do).
- The Chief's game on the first screen shows the child's ship as it is now. After the launch it carries the Level 2 Engine (the battle piece's lasting upgrades).
