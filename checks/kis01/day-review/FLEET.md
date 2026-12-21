# A ship a child can recognise

**Gemini returns · 21 December 2026.** [All 18 originals and review](../archive/2026-12-21-gemini-returns/README.md) · [C2 correction kit](../archive/2026-12-21-gemini-returns/KIS-C2-Lou.zip) · [Original prompts](../archive/2026-12-21-gemini-batches/README.md). Keep A, B and C. Retry only Lou’s two-boot walk. The red lace changes in C2 cells 4, 6 and 7. For C3 try a line about Bea steering in place of the pot covering Jo’s eyes. Fit the chosen cadet to the actual chair near 61% across. Check all eight, the four mug marks, the old photo, Lou’s movement and the Bag privately. Static review only. No art or dialogue change in the playable guest. D and E remain optional Manta trials.

**21 December 2026 · Proposal for KIS** · [40 outlines](../discoveries/gemini/ships/SHAPES.md) · [Gemini pilot and references](../discoveries/gemini/ships/README.md) · [Training decisions](SHIP.md#why-cadets-earn-their-parts)

Marc wants children to choose the way their ship looks, see it change when they add a part and recognise one another in space. The idea here is entirely digital. The number of designs is a target to explore. No new ship art, gameplay, save change, classroom rollout or release is approved by this note.

## Try this moment first

Jo opens the hangar. “See those ships? They all need work. Which one would you like to fly?”

Keep the little orange ship as one of the choices. Show a few contrasting pictures at a time, with **See more**, **Back** and **Later**. Keep a favourite in view as the child browses. Let them paint it and pick a name from the existing suggestions. Give a child who wants to explore immediately the familiar orange ship for now. Introduce it as one of the ships waiting at KIS until the child chooses. Make the colour and shape purely personal. Two children may pick the same one. No extra stats, cost or lost progress for changing appearance.

After three distinct Shield tasks the cadet still visits Rae, compares the parts and chooses Standard, Lucky Draw or Later. Keep the spinning cards and the exact result. Imagine they drew a blue Neutron Wall for a purple Manta.

> **Rae** “Your shield is ready. Take it back to Quick Otter at the dock.”

Let the child walk there. They can stop for a sandwich or a secret along the way. The saved part waits for them. On touching their own ship, offer **Add my shield** alongside the usual inspection choices. Show the generator slide into place and a blue field briefly wrap around the purple wings. Leave the generator visible with a small blue light. Let the child tap **Test my shield** and watch a rock bounce away.

> “You added the Neutron Wall to Quick Otter. It protects your ship from rocks.”
>
> **1 of 5 parts added**

The walk earns its place if the child sees a lasting change. Protect that first return. If five trips to the same pad start feeling like errands, allow a child to bring back more than one part at a time and add each separately. Never require a walk back after each training task. Keep installing a part separate from receiving a battle card.

## What changes on the ship

| Added equipment | Lasting change at the dock | A short test the child can choose |
|---|---|---|
| Engine Core | A new nozzle and light at the tail | Fire the engine on the pad |
| Navigation | A small dish above the cabin | Turn towards a star |
| Shield Generator | A shield plate behind the canopy | Watch the field turn a rock away |
| Weapons | A pair of housings on the wings | Aim at a practice target |
| Power Module | A battery panel on the side | Light up the cabin |

Each part has its own position, shape and single accent in its saved colour. Use the existing red, green, light blue and gold. A red part works. Avoid an alarm, a weaker-looking hull or a public score. Colours identify equipment versions. There are trade-offs. The [blue Engine Core gives more attack than gold, while gold supplies more health](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L4505-L4516). Keep names and numbers available on inspection. Don't ask children to read strength from colour alone.

Keep the painted body visible. At map size try one tail glow while flying and show the other four details on inspection. Preserve the compact equipment information when selecting a classmate. Never let a glowing border hide the outline. Use shape, markings and an approved ship name to tell two alike ships apart. Keep a separate, accessible indication of the player's own ship.

## What already works and what would change

- [Guest opening](../connected/opening.js#L81-L107) and [pad](../connected/cradle.js#L22-L33) share the same orange picture. The pad already draws a field in the installed Shield colour. [The guest](../connected/coach.js#L87-L106) offers Add at Rae. Moving that action to the hull would be new.
- [The choice is already saved separately from installation](../connected/shield-award.js). Show the saved result without another draw. Keep Add at the dock optional until the player acts. Update [ship inspection](../connected/arrival.js#L58-L68), My ship, return guidance and spoken lines together. Preserve the wing door and wrench on every design. Move the five Shuttle 3 lights to its own display before judging whether pupils understand the count.
- [KIS 07 map code](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L7148-L7153) draws a generic rocket with five colour marks for a nearby pilot. Personal shapes on that map would require the class service to support approved shape and paint IDs. Preserve [class boundaries, teacher control and safe names](../../../HANDOFF_Seeing_Each_Other_2026-12-06.md). Simulate with fictional ships first. No new sharing or free text.
- Use one stable shape ID and paint ID, separate from name, training, chosen equipment and installed parts. Old saves default to the orange ship. Use the existing part IDs and values. One accepted hull provides a painted image, recolourable panels, locations for the five parts, a name panel and a small map outline. The game adds parts separately. This avoids commissioning 40 × 4⁵ = 40,960 fully equipped paintings before even counting paint choices.

## How to decide whether to expand

1. First connect the real task, its card and the progress record per the [roadmap](../ROADMAP.md). Try the walk with the current hull and one Shield. Verify a saved draw, closing after the reveal, a detour, a reload and repeated taps. No second reward or lost item. No fixed task order.
2. Compare four designs in identical paint before adding choices. At the dock check scale, contact, wing access, name, canopy and whether the part stays visible. Use the existing 1024 × 768 visit as a [scale reference](../archive/2026-12-21-roadmap/visit/014.jpg). Test small map icons in both tablet orientations, including two similar ships and a child who does not distinguish red from green.
3. Ask a fresh player to find their ship among others, show what changed and explain how it helps. Can a hurried player get back to exploring? Can someone who chose Later still customise after earning parts? Record guesses and confusion. A correct save alone is insufficient. Expand towards forty only if the choices stay distinct and children enjoy them.

The pack contains briefs and existing references. No Gemini results, pupil trial, real iPad comparison or live class test yet.
