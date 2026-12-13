# Tamber things, sheet 1: a first try at pictures for the Bag and the Inventory [Proposal]

**For:** Marc, to paste into Gemini. **From:** the main thread, 13 December 2026.

[Marc, 13 December: "Do you need to start drawing things yet? ... we could probably do like five or six at a time ... the pink or magenta background for Google Gemini? Should we try it to see what comes out"]

## Why these six

- They are the things a child now takes in Tamber (148): the samples, and the jar.
- Each picture matches the game's own words for that thing (its look line, below), so the picture never says something the words do not.
- They will show on the Inventory cards (150.2), beside the name and the short description.

## How to run it

1. Open a **new** Gemini chat.
2. Attach the Frost Combs painting as the style guide:
   `https://christopherfi-dev.github.io/galaxy_math_quest/rooms/img/tm_ts07_2360.jpg`
   (open the link, save the picture, then attach it).
3. Paste the prompt below.
4. Save the result as `TM-things-1.png` and send it to the main thread.

## The prompt

```
Use the attached painting only as a style guide: the same painted look, brush texture, colours and warm evening light. Do not copy anything from it.

Draw six separate small objects in a grid of 3 across and 2 down, on a flat magenta (#FF00FF) background. Each object is whole and centred in its own space, well apart from the others, and none touches the edge of the picture. No shadows on the background. No text, no labels, no hands, no people. Each object is seen from slightly above, as if lying on a table.

1. A pinch of white frost in a small fold of plain cloth. The frost is made of tiny needles of ice.
2. A smear of soft golden sap on a small scrap of brown bark. The sap is shiny and still soft.
3. A chip of grey stone. One side is smooth and worn; the other side is sharp and freshly broken.
4. A thin, springy strip of reddish-brown pine bark.
5. An empty clay jar with a wide mouth, about the size of a mug. Smooth, plain, no pattern.
6. The same clay jar, full to near the top with still, clear water.
```

## The game's words for each (what the picture must agree with)

| # | Thing | Its look line in the game |
|---|---|---|
| 1 | a pinch of frost | "A pinch of frost in a fold of cloth. Up close, it is made of tiny needles of ice." |
| 2 | a smear of sap | "A smear of golden sap on a scrap of bark. It is still soft: it has not hardened into glowsap." |
| 3 | a chip of stone | "A chip of grey stone. One side is smooth and worn; the other side is sharp and new." |
| 4 | a strip of bark | "A strip of sunpine bark, thin and springy. It smells of resin." |
| 5 | an empty jar | "An empty clay jar, cold and smooth. Once it held a family's food for the Long Night." |
| 6 | a jar of water | "A jar of cold water. It is very still." |

## What happens next

- **Checked by code:** the magenta is even, about (254, 1, 252); six objects, each whole and separate, none at an edge.
- **Cut out by code** into six small pictures with see-through backgrounds, saved as webp.
- **Looked at by eye** at Inventory-card size on an iPad and a phone: can a child tell what each one is?
- **If it works:** sheet 2 is the other four Tamber samples (rust-red dust, sunpine needles, a strip of reed, a tuft of moss), then the station's things, which every child carries. A builder puts the pictures on the cards.
- **If it does not:** we change the prompt words, not the method.
