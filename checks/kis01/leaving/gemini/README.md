# Space pictures for Gemini

**[All ten Gemini originals are here](originals/).** Marc supplied S1.jpg through S10.jpg on 2 January 2027. The files are unchanged. Marc saw them at game size and said yes the same day. They are in his private copy of the trips, and in nothing the children play.

Start with [Tally lit](originals/S1.jpg), [Tally dark](originals/S2.jpg), [Brindaro](originals/S3.jpg) and [Xylophora](originals/S4.jpg) at the sizes below.

[Download the kit](GMQ-Gemini-Space.zip) · [Today and the plan](Today-and-plan.jpg) · [The ten prompts](PROMPTS.md)

![Today's pictures beside the rough plans](Today-and-plan.jpg)

Unzip it and open `START.html`. There are four cards, the most important first. Each card says what to attach and has a button to copy the message. Every picture also has its own complete prompt, in case one fails.

| File | Picture | Codex's order | Kept from the world | The game still adds |
|---|---|---|---|---|
| S1, S2 | Tally Station, power on and off | Replace | One tall tower with a listening dish, never a wheel. Everything outside comes from a room inside: glass dome and telescope, the Listening Room's round window, greenhouse with bare soil, rust-red engine, water and fuel tanks, docking ring, hangar door. The lamps are white with power and amber without, as in the rooms | |
| S3 | Brindaro | Replace, the ruler looks stuck on | Everything is measured: one canyon with side canyons at even steps, every fifth one longer | |
| S4 | Xylophora | Replace, keep the squares, make it a landscape | Squares, rectangles, triangles, round cactus gardens, pine woods, the clay Building Ground | |
| S5 | Voltara | Improve | The rainbow, the glowing leaves, the sparkling river, one dark city | The city's lights |
| S6 | Chronosia | Improve | Eight times of day side by side, the slow river, the Backward Mountain | The crack in the sky, so it can mend |
| S7 | Tamber | Improve | Cracked plates, rust-red dust, sunpines with glowsap, the frost that comes | |
| S8 | Zephyron | Later | The singing grass, one sea from mango to blueberry, five towns | |
| S9 | The trade beacon | Lower | The same design | The blinking lamp |
| S10 | Four unsafe planets on one sheet | Lowest | No air, melted, all cloud, frozen air | The ring, and the colours for each galaxy |

## Why the planets are flat

Gemini paints each planet as a flat map. The game wraps it round a ball, with its own light. That works for a still picture now, and the same map can go on a turning ball later. Nothing 3D is built.

- A 16:9 picture holds the whole planet in the middle 89% of its height, so a square in the picture stays a square on the planet.
- From the front a child sees only the middle half, left to right. What matters sits there.
- A map 2,720 pixels wide gives a ball of about 860 pixels. Today's balls are 220 to 560.

**Not known yet:** how well a turning planet runs on the older iPad. The test on an iPad in November showed a flat scene. Codex is right that this needs its own test. Start with one planet.

## Cards 1 and 2 first

Codex's advice, passed on by Marc on 1 January: make S1 to S4, then look at those four at the size children see before making the rest. On an iPad on its side that is:

These sizes were worked out from a simulated iPad screen. Nobody has measured a real one.

| | Points | On the glass |
|---|---|---|
| Tally Station | 271 × 352 | about 7 cm tall |
| Brindaro | 189 | under 4 cm |
| Xylophora | 230 | a little over 4 cm |

Upright they are up to a sixth larger, and on a phone about half. Two things to watch: Brindaro's canyons look carved by water, and Xylophora doesn't look like a quilt.

## Shown at game size, 2 January

Marc asked to see them at game size, in private, before anything went in. He saw the real flight page with the old pictures and with the new ones in the same places. Then he said: “Yea. Do your update”.

| Picture | What it looks like at game size |
|---|---|
| Tally Station | The best of all. Dome, greenhouse, engine and docking ring can be read. S2 lies exactly over S1, so nothing has to be made by code. With the power off, two painted stripes are gone too: the orange one and the green one. |
| Brindaro | A canyon carved by water. The ruler is gone. |
| Xylophora | In for now. Better than the old tiles, but still a quilt. The rough plan had too many small fields, and Gemini followed it closely. A new try needs a plan with bigger woods, water and hills. |
| Voltara | Beautiful land, but the rainbow is gone: the pink and gold sit at the poles, where a child can't see them. The story opens with “Rainbow skies!” `fit.py` adds rainbow clouds round the city, and the city's lights. |
| Chronosia | Real land with a river and the Backward Mountain. The crack goes over it. The eight times of day hardly show. |
| Tamber, Zephyron, the beacon, the unsafe planets | Good as they are. |

Together they weigh about 740 KB. The ones before weighed about 310 KB.

## In the private copy

1. The originals stay in `originals/`, unchanged.
2. `fit/fit.py` makes the game's pictures and puts them in `../trip/art`. It wraps each map in the game's own light, and cuts out Tally Station and the beacon.
3. The game adds Voltara's city lights when the child has turned some on, and the beacon's blinking lamp when trade is open. Chronosia's crack is painted on by `fit.py`. It can't mend yet.
4. Tally Station is lit or dark by whether the child has restored the power. Marc said yes to its new words: [old and new](../trip/README.md#words-that-are-new).
5. The ship's window pictures were taken again from the real flight, with a second one each for Tally Station and Voltara.

**The film of landing on Voltara** showed the old striped planet and the old beacon. Since 2 January it starts with the painted ones, in Marc's private copy only: [how](../trip/README.md). For that, `fit.py voltara` also lays the half of Voltara that we see out flat: the land, and the rainbow clouds over it.

## Checked

The unzipped kit was checked offline on a computer and at phone size. Each copy button, link, picture, tick and prompt position was checked. All ten returned JPEGs opened and matched the subjects in the table.

The ZIP is here and was sent to Marc in the chat. **It isn't on Drive:** it is 7.9 MB, and the connection to Drive carries about 7.5 MB at a time. No second ZIP is needed: Codex downloaded this one from GitHub and it works.

ZIP SHA-256 `34c4fad9692a861281e009e817b73d6c40786595ed2deb71ed782b0370f9987d`

`make/make.py` builds everything again. `make/words.py` holds every word. `make/check.js` tries the kit.
