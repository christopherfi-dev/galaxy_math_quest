# Voltara played like KIS Station

**State, 2 January 2027:** only in Marc's private copy. It isn't on the children's play link, and it isn't in the students' class game. It waits for him to play it and say yes.

Marc, 2 January 2027:

> "Do 1 for now. Like my kids don't wanna play that like it's weird. Because the walking looks bad if it's just gliding along..same with the bag and the menu. Do what you can to align this with the KIS station."

"1" was: keep the side view and add KIS's menu, Bag and steps, with no new pictures.

![Before: a smaller picture, a white panel and a cadet who glides. Now: a full-screen picture, KIS's bar, a cadet who takes steps, and KIS's Bag](pictures/like_kis.jpg)

## What is new for a child

- **Steps.** The cadet walks with KIS's pictures and KIS's rhythm. A gold ring shows where they are going. They turn to what they visit, stop beside people, and now and then look round. Classmates walk the same way.
- **Menu.** The picture fills the screen. KIS's dark bar holds the next job, My ship, My cards, Bag, Hint, Actions and ☰.
- **Words come on KIS's card,** one short page after another. "Go on" is gone, so nobody walks off before Lumi or the elder has finished. That repairs two things from [the one page](ONE_PAGE.md): the lost celebration and the hidden clue.
- **Choices are on the card too.** The fruit tree: Take one, or Leave it there. The ship: Fly away, or Step back. Lumi's questions are there as well.
- **Bag.** The things from KIS and Tally are in it. Touch a thing, choose Give, Use or Join with, then touch the person or the thing. The string still ties to the magnet, and KIS remembers it.
- **Digging.** Choose "dig" and touch the tall tree. The cadet walks there first.

The side view, the maths, the story and the rewards are the same. KIS and Tally are unchanged.

## Words, old and new

Most new words are KIS's own, already on the children's play link. The ones marked **new** are mine, for Marc to change or approve.

| Where | Old | Now |
|---|---|---|
| Typing | A box that says "like: talk butterfly", and "Do it" | Type an action (KIS) |
| Bar, title | – | Planet Voltara (**new**) |
| Bar, next job | – | The names already in Mission, such as "Cross the Sparkling River". When all are done: "Voltara shines." (**new** there) |
| Bar, a doing word | "Butterfly. Now tap a doing word. Or tap Do it to look." and "Go where? Tap a word below. Or tap the picture." | look · Tap a person or object × / go · Tap a door or direction × (KIS) / use · Tap a thing or choose from your bag × (Tally) / dig · Tap the ground × / eat · Tap a thing × (both **new**) |
| Bar, giving | – | Give the FlavorBurst · Tap someone / · Find someone. KIS says "Tap a person", but here it can be a Gumblefish or a butterfly (**new**) |
| Bar, using | – | Use the FlavorBurst · Tap a person or thing (KIS) |
| Give, and it wasn't a person | – | Tap someone to give it to. (**new**, for the same reason) / There's no one here. Find someone to give it to. (KIS) |
| Nobody wants it, or nothing happens | – | "No thanks. You keep it." / That didn't work here. / The FlavorBurst is still in your bag. (KIS) |
| Fruit tree | The words only | The same words, with Take one / Leave it there |
| Ship | The words only | The same words, with Fly away / Step back |
| Bag and Join with | Look and Use | KIS's words |
| Actions | look, take, use, give, talk, eat, dig, go | The same, with KIS's look in, look under, look behind, open and push |
| After a touch | A blue line such as "> TALK BUTTERFLY" | Nothing. Typed words still show it, as at KIS |
| Long talks | Go on | The pages of the card |

## What still isn't like KIS

- **Inside My ship.** It shows the same panel as on Tally. KIS shows pictures of the ship, the cadet and the five parts.
- **The Map button.** Voltara keeps its small row of dots.
- **Walking to the back.** That needs painted places with a floor. It was choice 2.
- **Other worlds seen from the side,** such as Brindaro. The cadet still glides there.

## For the Conductor

- The piece is `voltarakis.py`, `voltarakis.js` and `voltarakis.css` in `checks/kis01/revision/`. It is off. `build.py --next voltarakis --out DIR` adds it.
- Without it, the build is the children's version, byte for byte.
- It changes `flight.html` only. It takes the Bag and its look from the Station that was just built, so a change at KIS comes along.
- It works alone, with `--next trips`, and with [the first night](night/README.md). Each can go out without the others.
- It writes one thing in the KIS save: whether the string is tied to the magnet. It goes through `kisTab.store`, because a direct write stops the game with "Game paused".
- Every change must match the page exactly once, or the build stops.

## What was checked

Claude played it by touch in a browser, at iPad size both ways up and at phone size, next to KIS and next to the children's version. No AI testers and no full test run.

- **Walking:** two cadets filmed in both directions, two pretend classmates, the hop over the river, the dark tunnel, and the iPad's "reduce motion".
- **The story:** from the landing to flying away, with mistakes in the sums, in pieces and not in one sitting. Every place, all ten jobs (one of the three street boards), and a day that meets both goals.
- **Bag:** giving, using, joining, untying, changing your mind, things that nobody wants.
- **Around it:** closing and opening the game, landing again, Tally afterwards, the first night, and the private copy from its first page.

Not checked: a real iPad, real children, and the other cadets' steps one by one.

## Seen, not fixed

- On a phone, the label "FlavorBursts" covers "your ship". The children's version does it too.
- At the plan table, with the iPad sideways, the words about a place run over the line that counts happy and unhappy people. The children's version does it too.
- After the tower count, the card cuts one of Lumi's sentences in two, after "1,650?".
