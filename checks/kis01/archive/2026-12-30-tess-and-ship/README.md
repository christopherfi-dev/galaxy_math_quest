# Tess, the Trophy Room and your ship · 30 December 2026

**On the children's play link since 31 December 2026**, with temporary art. Marc played a private copy, had it changed, then asked to add it so that “their progress has been saved”. Game commit `b351f34a`, website commit `34c2501b`. The class game and `flight.html` are unchanged.

**The direction Marc passed on:** "The cockpit stays locked." "The child first discovers Tess inside the locked Trophy Room. Don't introduce another locked cabin." "No minimum number of ship parts." "No required conversations or clues." "No artificial delays." "No automatic appearance of the cockpit key." A child can still finish KIS and launch without meeting Tess.

**The way there:** magnet and string, steel key, Trophy Room, Tess, cockpit key, inside your ship. The steel key puzzle is the one KIS already had, so the key is still used from the Bag. There are no cards, hints, scores or maths in any of this.

## After Marc played it

Marc said, "That was fun. Some issues." What changed the same day:

| What he said | Now |
|---|---|
| Knock or Listen "put you back into the room" | You stay at the blue door until you step back. Talking to Tess works the same way. |
| "It should say the door slides open!" | The key turns, the wall hums and you see the door slide open. ![The blue door](door.jpg) |
| "I'm so good at it!" "What is it?" | "I can stand still for nine whole minutes. Then my nose itches." |
| "We never saw her?" | "I wanted to! But I'm shy with new people." |
| "Instead of saying tip it" | "Tilt it" |
| "The option to learn more about her brother is gone" | Questions you haven't asked stay. Once you've heard of Milo, you can always ask for more. |
| Bea comes up before the player has met her | Tess explains who somebody is before she talks about them. |
| "I cannot go back in" | Tapping any part of the ship offers "Climb in" first. |
| "Maybe have a couple more rooms inside" | A kitchen and a bedroom. |
| "Customize some things as soon as we go into the ship" | "Choose my colours!" comes up the first time aboard: seat, paint, lights and something to hang up. |

Codex's three faults are fixed as well. Tess steps aside instead of standing inside the cadet. Jo and the furniture stay in the cockpit window. "You came back!" waits until you have really left.

## What a child can find

1. **The locked cockpit.** Tap the glass at the Arrival Dock. Look in, pull the handle or knock.
2. **Who is Tess?** Nine people each have one thing to say about her, and something new once you've met her. Pip's is under "Tell me a story."
3. **The blue door.** Listen, knock or peek. Somebody counts down and always stops at two. A paper ship slides out, asking "WHO ARE YOU?"
4. **The Trophy Room.** It looks empty. One trophy is very good at standing still. ![The statue](statue.jpg)
5. **Tess.** She gives you the key straight away, then beats you to your ship. How?
6. **Behind the wall.** The Trophy Room, Old Store and this passage join up. Three spy holes look at the real rooms, and the first shows your ship with the parts it has now. ![Your ship through a spy hole](spy-hole.jpg)
7. **Inside your ship.** Seats, paint for the whole ship, lights, something to hang up, flying suits, hats and shelves for your own finds. Everything you choose is kept. The crew notice what you wear. ![Choosing a seat](seat.jpg)
8. **The dashboard.** All eight buttons do something funny with no ship parts. Engine, Shield, Map, Radio and the red button change when you earn the real part. ![The horn](horn.jpg)
9. **Coming back.** Something may have changed while you were away. Tess can come aboard, and she plays statues with you.
10. **The kitchen.** Build a sandwich from ten fillings. Too many and it falls over. Look after a cactus, choose tiles and look in the fridge. ![The kitchen](kitchen.jpg)
11. **The bedroom.** Bunk beds, a cuddly toy, a poster, a rug and a star lamp. Tess likes pillow fights. Somebody very small lives under the bed. ![The bedroom](bedroom.jpg)

If a child reaches the Old Store first, the hook works but the wall asks for a password. It only opens once they've met Tess. From the Trophy Room side the trophy opens it at any time.

## Words for Marc

Every new line is a draft. They're all in [tess.js](../../revision/tess.js) (the door, Tess, what people say, the passage) and [myship.js](../../revision/myship.js) (inside the ship).

## Temporary

- Tess borrows the look of a cadet that a child can also choose, in a purple suit. If the child is that cadet, she says so.
- The cabin, kitchen, bedroom and passage are made by [paint.py](paint.py) from pictures already in the game. Seats, locker, hats and hanging things are simple drawings.
- Space hasn't changed, so the suit and hat stay at KIS.

## What was tried

First version: the Conductor played the main path, the Old Store first, and the locked cockpit first. Then Marc played it.

After his changes, the Conductor looked at the blue door, Tess's talk, all three ship rooms and going back in with no parts and with all five. This was in a browser at iPad and phone sizes, not on a real iPad. The saved checks were not run. 

Before release, five games saved in the older version were opened in this one: a new game, the steel key in the Bag, both star chips, the Trophy Room already open, and a finished ship. Rooms, cards, Bags and ship names stayed the same. A new player went through the opening, and a finished ship lifted off. **That lift-off found a fault:** the ship chooser had a list with the same name as the game's own list of ship parts, so a finished ship couldn't fly. It was fixed before release. A game saved in this version may not open in an older one.

The private page's starting places are made by [starts.js and make.py](../2026-12-29-star-projector/private/).
