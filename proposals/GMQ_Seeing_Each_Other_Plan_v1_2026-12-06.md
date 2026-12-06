# Seeing each other: the plan (v1, 6 December 2026)

From the seeing-each-other builder, for the main thread and Marc. Nothing is built yet.

**Marc's words [Source]:** "Yes to having them see each other. And being able to battle that way in space. And no to the leaving notes." A list of names with a wave is "not actually seeing each other on a server". "Battling with their finished ships... should be happening outside in the universe with the galaxies."

**What is there today [Source: the game, 124.15]:**
- The space map shows the galaxies and the child's own ship. Two pretend ships ("Cadet 4", "Cadet 9") already fly between galaxies. Tapping one says: "Battles with other cadets come later."
- Every ship is drawn the same way (one rocket). A ship has a name the child chose, and five fitted parts, each red, green, light blue or gold.
- Live battles start only in the Launch Bay battle room: classmates are tiles with names; tap one, invite, they say yes.
- The server keeps who is in the battle room (`room`), invites, and the battle itself.

---

## 1. In space: what a child sees and does

1. The child is on the space map. Around them are **their classmates' own ships**, where those classmates really are:
   - **flying:** moving along the line between two galaxies, at the speed the classmate flies;
   - **parked:** waiting beside a galaxy (a classmate on the map there, or landed on one of its planets).
2. Each ship is the same rocket as the child's own, with **its five part colours** in a stripe on the hull, and **its name** on a label. The cadet's first name shows too, as the Desk's "names" setting says (cadet and first name with the ship; ship only; first name only) [Proposal: the setting Marc already has].
3. A ship whose cadet is **inside a place** (on the station, on a planet, trading) is drawn dim, parked by its galaxy. Its label says "on Planet Voltara" (the planet, never the task).
4. Tap a classmate's ship:
   - **Far away:** "The Comet, Cadet Nova's ship. It is at Galaxy Metrica. Fly there to meet it." [Proposal: meeting needs flying, so space means something.]
   - **At the same galaxy, its cadet on the map:** the ship comes alongside yours in the picture. The desk says "Battle Cadet Nova?" with the kinds of battle they can have (practice; friendly when one of them has their own ship), exactly as in the Launch Bay today.
   - **Dim (inside a place), or busy:** "Cadet Nova is on Planet Voltara now." No invite.
5. The classmate sees, in their own picture, your ship come alongside theirs. Their desk: "Cadet Orbit's ship, the Star Hopper, wants a battle. A friendly battle: you fly your own ship." Buttons: **Yes** and **No thanks**. One minute to answer, as today.
6. **Yes:** today's live battle opens, the same engine and rules [Source: Marc: the rules are his]. It uses one battle from each child's count, as today.
7. **After the battle**, both children are back on the space map, parked at the same galaxy, where they were. The words say "You are back in space, at Galaxy Metrica."
8. **No thanks, or no answer:** "Cadet Nova said no thanks." The ships drift apart.

**Two pretend ships today:** with a server, real classmates replace them. With no server (the preview), the two pretend ships stay as they are, and tapping them says what it says today [Proposal]. Nothing new shows, and there is no error.

**The Launch Bay battle room stays** [Proposal]. A child who has not launched yet still battles there.

## 2. In places: what a child sees

**What is there today [Source: the game]:** in every place the child is drawn as a figure: on the KIS Station, Voltara, the small worlds, Chronosia, Xylophora, Brindaro and Stardust's ship it is the same drawn astronaut for everyone; on Tally Station it is the painted cadet the child picked on day one (one of eight). Where a child stands is kept as a tile (station, Xylophora, Stardust, Chronosia's map), a point along the ground (Voltara, small worlds, Brindaro), or a point in the painted room (Tally Station).

1. A child is in a place. **Classmates in the same room or scene are drawn in the picture**, standing and walking, each as their own cadet, with their first name above them (by the Desk's setting).
2. They move as the classmate moves: the game gets a new spot every 2 seconds and walks the figure there, so nobody jumps.
3. Only classmates in **the same room** show. A classmate in the next room does not.
4. **Tap a classmate** (or type "look at Nova"): "Cadet Nova is here too, on their own job." Every drawn thing answers "look" [Source: CLAUDE.md]: "look under Nova": "Cadets don't look under cadets!" There is no invite and no message in places [Proposal: battles are in space, as Marc said; places stay for the quests].
5. **Never at a secret's spot** [Proposal]: a classmate standing on, or next to, a hiding place or a find is drawn on the nearest plain spot instead. A classmate searching under a bed must not show the child where to search.
6. **Never where my world is different:** each child's world is their own (a door open for one is shut for another; numbers differ). A classmate standing where my picture has a wall or a closed door is drawn at the nearest spot I can stand on, or not at all.
7. The desk gets nothing new unless the child taps a classmate. At most one line when a classmate comes in: "Cadet Nova comes in." [Proposal]

## 3. Keeping children on their tasks

- **Only a child on the space map, not flying and not in a task, can be asked** [Proposal]. A child in the asteroid belt, at the trade market, reading a card, or inside any place is shown as busy, and their ship cannot be tapped for a battle.
- **No pestering** [Proposal]: after a "No thanks", the same classmate cannot ask the same child again for 5 minutes.
- **The Desk** [Source: Marc]: one switch for the class, "Seeing each other: on / off". Off: the game is as it is today. [Proposal] It starts **off** after the server update, so Marc turns it on when he chooses.
- Live battles keep their own Desk switch (on today). Battles in space need both on.

## 4. What a child must never see

- Another child's numbers, answers, scores, cards or progress in a quest. The server never sends them. A classmate is only: a ship name, a first name, five part colours, where they are (a galaxy, or a place), and busy or not.
- **Where a secret is.** A classmate is never drawn at the exact spot where they stand inside a room. See §2.
- Any words from a child. The server sends only ids from fixed lists (a galaxy, a place, a room). The game turns those into its own words. Names come from the server's own records, never from the page.

## 5. The server (0.4.4 [Proposal])

- **One new action, `near`,** in `gmq-world-live.php`. The iPad sends where it is, about **every 2 seconds** while the space map or a place is showing:
  - in space: `{ galaxy }` (parked), or `{ from, to, part }` (flying; `part` 0 to 1);
  - in a place: `{ place, room }`;
  - `busy`: true or false.
- The server checks every id against fixed lists (the galaxies; the places; each place's rooms) and refuses anything else. It never stores or sends a word from the page.
- **It answers** with the class's other cadets who were seen in the last 10 seconds: a hidden id, the name (from its own records, by the Desk's setting), the ship name, the five part colours (from the saved game, as the friendly battle already reads them), where they are, and busy. Plus the invites, as `room` sends them now.
- **A classmate who closes the game disappears within 10 seconds.** [Proposal] The game also says "gone" when the page is hidden, so it is usually at once.
- **Invites and battles use today's calls** (`invite`, `invite_answer`, `live`...). `invite` gets one more check: in space, both ships at the same galaxy, both not busy.
- **Load:** 16 iPads every 2 seconds is 8 small calls a second. Each reads and writes one small file (`data/live/CLASS/near.json`, under a lock, so two iPads at once never lose an entry). The names and ship colours are kept in that file when each cadet writes, **so the server does not open every saved game on every call** (the `room` action does that today; it is fine for a short battle-room visit, but not for 16 iPads all the time).
- **The Desk** gets the switch and a line: "In space now: 6. In places: 5."

## 6. Cost and order [Proposal]

1. **Space and battles in space** (what Marc named most): server `near` and the Desk switch; the game's ships on the map, tap, invite and answer on the desk, back to space after the battle. About one version of the game and one server version. A test with three pretend iPads.
2. **Places** second: Tally Station and the KIS Station first (the painted cadets exist on Tally Station; the station is where most secrets are, so its secret-spot rule needs the most care), then the planets and worlds. About one or two more versions, depending on decision 3.
3. **Checks** with each step: three pretend iPads (two in one class, one in another), as the brief lists.

## 7. Decisions for Marc [Proposal]

1. **Who can be asked for a battle in space?**
   - (a) A classmate at the same galaxy, both on the space map, not flying, not busy. **[Proposal: my pick.]** Space matters: you fly to meet someone. No child is pulled out of a task.
   - (b) Any classmate on the space map, anywhere. Easier to find a battle; flying to meet means nothing.
   - (c) Also classmates inside places: the invite waits until they come back out to space. Most battles; but a child on a task knows someone is waiting, which pulls at them.
2. **How exactly are classmates placed in a room?**
   - (a) Where they really stand, but never on or beside a secret's spot, and never where my room is different. **[Proposal: my pick.]** Alive, and safe. Costs a list of secret spots for each place (the game has them).
   - (b) Only which room they are in; drawn on a few set standing spots, still or nearly so. Cheapest and safest; it looks less like real classmates walking about.
   - (c) Exactly where they stand, everywhere. Most alive; it can show where a secret is.
3. **How does a classmate look in places other than Tally Station?** Today the child's own figure there is the same drawn astronaut for everyone.
   - (a) Their own painted cadet (of the eight) in every place, and the child's own figure too. **[Proposal: my pick.]** Children know each other at a glance, and see themselves as the cadet they picked. Costs the most: the painted cadets drawn in seven more kinds of place, and each one checked in pictures.
   - (b) The same astronaut for everyone, with the name above. Cheap; classmates look alike apart from the name.

**Decided by me, each [Proposal]:** the kinds of battle in space are the Launch Bay's (practice; friendly when one of the two has their own ship), and the Launch Bay stays; the Desk switch starts off; a "No thanks" stops that classmate asking again for 5 minutes; 2 seconds between updates; gone after 10 seconds; no chat, no waves, no notes [Source: Marc].

## 8. What could go wrong, and what to check

- **Did I read "battle that way in space" right?** I read it as today's card battle, started by meeting a classmate's ship in space. If Marc means a different kind of battle (ships flying at each other), this plan is wrong at its centre. **Worth asking him in one line.**
- **Children chase each other instead of doing quests.** Check: Marc watches one lesson with it on; the Desk switch turns it off at once.
- **Hurt feelings:** a child always told "No thanks", or never asked. The 5-minute rule stops pestering; nothing can stop a child being left out. Marc may want to know who said no (the Desk could show it [Proposal, not planned]).
- **Something given away:** the ship's part colours show how a child's ship is fitted (the friendly battle shows this already); "on Planet Voltara" shows where they are in the story. Neither shows an answer or a number. Check every word the server sends against §4, in the test.
- **Two worlds that differ:** a classmate drawn through my wall, or in a room I have not opened. Check on the station with one child at the start and one at the end of the 15 tasks.
- **Load on Marc's host:** check with 16 pretend iPads at 2 seconds for 10 minutes on a local PHP server: no lost entries, no slow answers, the file stays small.
- **A battle in space, and back:** both return to the same galaxy, after a win, a loss, a child who leaves, and a closed game. The test plays each.
- **No server (the preview), an old save, a cadet who never picked a cadet (shown as cadet 1):** nothing new shows, nothing breaks.
