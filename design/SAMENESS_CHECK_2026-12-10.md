# The sameness check: Tamber, Orrindell, Pomberra, Hethra, Ossaline

**Date:** 10 December 2026. **From:** the writer of Orrindell, Pomberra, Hethra and Ossaline. **Asked by** the conductor.
**Why:** five worlds were written fast, four of them by one writer. A child who plays two a week apart should not feel they are playing the same world twice.
**The rule for fixing:** fix the later world, not the earlier one, by small edits. Keep every number rule; re-run its check. Changes to Orrindell's and Pomberra's slice 1 are listed at the top of their `START_HERE.md`.
**The order the worlds were made:** Tamber (Marc's), Orrindell, Pomberra, Hethra, Ossaline.

## The table

| | Tamber | Orrindell | Pomberra | Hethra | Ossaline |
|---|---|---|---|---|---|
| **Pressure** | The Long Night coming: cold, frost | Shadow softens the mud; Darkfall | Moss tears under weight; an orchard rotted | A gritty wind that buries; storm season | The spouts' order broke |
| **Main place** | The Night Hall (a cave) | Stilt village round a pool; the Moonwell | Terraced grove; the Sorting Barn | Rock-fin village; two valleys | Clay village; the Wait-House; the Flats |
| **Main tool** | Glowsap lanterns; tipping bowl; share balance | Mirrors; corner glass; the Panel Book | Crates of cells; the weighing hook | Storm jars; pebble board; drift poles; notch stick | Colour strip; wait-wheel; painted stones |
| **What broke, who broke it** | Nothing; a vanished people's machines, restored | **A boy (Tib) took a panel in secret and owns up**; his father lies | Nature: rot, and sneezing fever | Nobody; an elder once chose by guessing | **Was: a boy (Pirro) dropped a salt block and owns up.** Now: salt spray crusts on its own |
| **Helpers' roles** | Two strange creatures (Ilvo, Fessk) | **Old keeper who can't climb** (Ostra); a grandmother | **Was: old grove-keeper with old eyes** (Odda); a packer; a minder | The oldest grandmother (Oolu → Hussa); the herd-keeper | **Wheel keeper** (Odrin → Corvel); a baker; gatherers |
| **Payoff** | Light shared in the lantern wall | Darkfall: every step glows | The Planting Fair: rows planted | **Was: Weighing Day**; the vote, a year line | Gatherers home; golden bread |
| **Keepsake card** | (Tamber's locker) | The Moonwell at Darkfall | The new orchard in rows | Given by the grandmother | The five spouts in their turning |
| **Names** | Oshari, Ilvo, Fessk | **Ostra Vell**, Tib, Bram Dask, Wenna | **Odda Venn**, Tamsin Brack, Fenn, Ma Wenlow | Teffin Garl, **Oolu**, Nub | **Odrin Wey**, Quenna Dulse, Ivet, Pirro |
| **Repeated sense words** | glow, **hum**, warm, cords, frost, night | moon, glow, **hum** (Pellifers hummed), night, cord (binding) | whistle, grey cloud, springy | grit, hiss, wind | mist, steam, hiss, warm |

## The pairs too alike, and what was changed

| # | Pair | What was too alike | Fixed in | The change |
|---|---|---|---|---|
| 1 | **Orrindell ↔ Ossaline** | A village boy causes the trouble in secret, then owns up (Tib; Pirro) | Ossaline | Nobody is to blame: salt spray from the pans crusts in a resting spout's throat "once in a long while". Pirro only lost his strip and a boot, and asks to help pour. |
| 2 | **Orrindell ↔ Pomberra ↔ Hethra ↔ Ossaline** | Four elder or keeper characters whose names start with **O**: Ostra, Odda, Oolu, Odrin | Pomberra, Hethra, Ossaline | **Odda Venn → Gisla Pundy; Oolu → Hussa; Odrin Wey → Corvel Wey.** All searched new. |
| 3 | **Orrindell ↔ Pomberra** | An old keeper who can't do the job (Ostra's back; Odda's eyes), so the child does it. And "Vell" / "Venn" | Pomberra | Gisla is middle-aged and busy with her sick pickers. One slice-1 line: "My eyes are past small marks." → "I've a grove of sneezers to see to. Count them for me: how many pods do we send?" |
| 4 | **Tamber ↔ Orrindell** | Humming people (the Oshari's hum; the Pellifers "hum while they work", Ostra "hums one note") | Orrindell | The Pellifers **click their tongues softly**; Ostra **taps her hand mirror**. Only the facts and world files said it; no slice line changes. |
| 5 | **Pomberra ↔ Hethra** | "Weighing": Pomberra's weighing hook, Hethra's Weighing Stone and Weighing Day (and Tamber's share balance) | Hethra | **Weighing Stone → Grit Stone; Weighing Day → Hands Day** (the families vote with a hand flat on the ground). |

## Pairs looked at and kept (with the reason)

- **Long-and-safe against short-and-risky routes** (Orrindell's Causeway and Leaning Stones; Pomberra's three ways; Ossaline's Rim Ledge and the Flats). The place-first prompt asks for a choice of routes, so each place-first world has one. The dangers differ (shadow, torn moss, spout mist). Kept; noted for the next world (below).
- **Two shaggy beasts** (Pomberra's six-legged sproddles; Hethra's four-legged curly orange gumbals). Different jobs (pack beast; herd for milk and fur), shapes and colours. Kept.
- **A gathering of the whole village at the end** (Pomberra's Planting Fair; Hethra's Hands Day). One plants, one votes; after the rename the names no longer echo. Kept.
- **Night** (Tamber's dusk before the Long Night; Orrindell's moonlit night). Orrindell was made before the avoid list named "a long night"; its night is short, blue and moonlit. Kept.
- **Cord** (Tamber's door cords; Orrindell's binding cord). Orrindell's cord is a sealing tool measured round a panel, never a record. Kept.
- **Glow** (Tamber's glowsap; Orrindell's blue steps at Darkfall; the skeeler jar). Moonlight on mud, not stored light. Kept, but no later world may glow.
- **Hiss** (Hethra's grit; Ossaline's spouts). One word, two sounds. Kept.

## Number rules and checks after the changes

No number rule changed. Re-run on 10 December after every edit:
- `python3 -I checks/geometrica_numbers_check.py`: PASS.
- `python3 -I checks/pomberra_numbers_check.py`: PASS.
- `python3 -I checks/hethra_numbers_check.py`: PASS.
- `python3 -I checks/ossaline_numbers_check.py`: PASS.
- `python3 -I checks/promptbook_slice2_build.py`: PASS (the slice-2 books and Ossaline's books rebuilt with the new names). The hand-written slice-1 books of Pomberra and Hethra were edited by hand, and their attach zips refreshed.
- Not changed: the drafts, drift checks, comparisons and starting prompts. They are records of how each world was chosen, so they keep the old names.

## What the next world must avoid (added to the avoid list)

- A child of the village who causes the trouble and owns up.
- An old keeper who can't do the job, so the child must.
- Names starting with O for elders; names ending -ell, -enn.
- Humming, glowing, weighing, a village vote or fair at the end.
- And each world's pressure, place and tool in plain words: a long dusk before a cold night; mud that softens in shadow; moss that tears under weight; a wind that carries dust; spouts that fire in turn.
