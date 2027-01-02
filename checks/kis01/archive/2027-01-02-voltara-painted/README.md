# Voltara, painted

2 January 2027, by the Conductor. **In Marc's private copy only, until he has played it.** The children's link still has the Voltara that is drawn by code.

Marc passed on: “Fit these seven pictures into Voltara in my private copy. Include the child's actual ship. Adjust walking and touch positions to the paintings, particularly at the river. Keep the maths, dialogue, choices, rewards and saves unchanged.” Also: “Let me experience the opening through meeting Lumi and receiving the crystal key. Show me what happens when power returns. No more Gemini commissions yet. No publishing.”

![Six pictures from the game: flying down, the meadow with the child's own ship, the river, Lumi giving the crystal key, the plaza with the power back, and the meadow with the city lit.](six.jpg)

## What is new

- **Four places are Gemini's paintings:** the Landing Meadow, the Sparkling River, the Power Plaza and the Council Hall. So are the three councillors, the Gumblefish and the butterfly. [Who they are](../../../../design/voltara/pictures/README.md).
- **The child's own ship** stands in the meadow, with its name, its weapons and the parts they chose. It's KIS's own picture of it.
- **The landing.** The flight thread's dive over the planet, with houses, trees and clouds cut out of the paintings. Inside the clouds it changes to the painted meadow, and the child's ship comes down. About 10 seconds the first time and about 6 after that. A tap skips it.
- **The power comes back.** The child switches on the energy plan, and the tower lights up over the plaza. Then the city lights up, seen from the meadow: only the places the child chose. The words come after that.
- **Walking and touching** follow the paintings. At the river, the four stones lie between the two banks.

## How the light is made

No painting was made twice. `lights.py` finds the windows and the lamps in each painting and makes one picture of only what shines. The game lays it on top, and the child's plan decides which parts of it show. For the evening, the game darkens the whole painting.

## What is still drawn by code

The three streets, the Cable Tunnel and Nomad Hollow. So the look changes when a child walks from the plaza into Home Street.

A few small things weren't in the seven pictures, so code draws them to match: the stones, the round rock, the tiny door, the SOS notice, the city sign and the plate on the Council's desk.

## Where the words don't fit the pictures

The words weren't to change, so these are for Marc to decide.

- The Hall's windows say “Outside, the dark plaza.” The painting shows a bright sky and green hills.
- The game says the three “look tired, and kind” and “seem tired, and glad to see you”. The green and the blue one look cross. They have one pose each, so they still look cross when the power is back.
- V1 also shows two round bombs. The story has no bombs, so they aren't in the game.

## Seen on the children's link, not repaired there

On a landing, the card says “Tap the picture to skip.” The card lies over the whole screen, so a tap does nothing until the child has tapped OK. The film then ends by itself. The flight thread found it too. It's repaired in this version only.

## How to make it

    python3 -B build.py --next fromtalk --next onebag --next painted --out BUILD     in checks/kis01/revision
    python3 -B make.py WORK --into ../../../../docs/rooms/img                        here, only when a picture changes

- `make.py` makes all the pictures from the seven originals. It calls `cut.py` (people and animals), `lights.py` (what shines), `props.js` (the small drawn things) and `fly.py` (houses and trees for the landing).
- The game code is [voltarapaint.js](../../revision/voltarapaint.js) and [voltarapaint.py](../../revision/voltarapaint.py).
- The dive is `film.js` and `film.py` in [leaving/trip](../../leaving/trip/), and the pictures `voltara_land` and `voltara_sky`. They come from `claude/leaving-kis`, commit `c797b412`, unchanged. The normal build doesn't use them.
- Before a release, the 48 new pictures also need .png copies, for an iPad that can't show .webp.

## What was tried

In a computer's browser with made-up games, by touch: an iPad both ways up and a phone. **Not on an iPad.**

- From space to the crystal key, the tower count, the energy plan, the lights, and out into the plaza and Home Street.
- Skipping the landing, a second landing, and a browser that can't show the film.
- Two made-up classmates in all four places. A game closed and opened again in each of the four.
- The children's version is the same as before, byte for byte.
