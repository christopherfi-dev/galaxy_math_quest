# First Gemini test for KIS · five ships and the Dining Hall

**MacBook download** · [KIS-Gemini-Mac.zip](KIS-Gemini-Mac.zip). Download and double-click the ZIP, then open KIS-Art-Desk.html in a browser. It works without ChatGPT. The kit includes the original seven files plus the self-contained prompt page. Rebuild it with [mac_pack.py](mac_pack.py). Both references and both initial prompts were verified using the extracted HTML in offline Chromium at 1366 × 768. This was a simulated desktop check. Mac hardware and Safari remain untested.

**21 December 2026 · Draft.** [Download the seven-file pack](KIS-Gemini-First-Test.zip) · [Phone guide](KIS-Art-Desk.html) · [Room layout and colours](Dining-plan.png) · [Sources](../../discoveries/gemini/pilot). These files contain prompts and references. There are no Gemini results yet. No game or classroom changes.

## Two requests

1. Attach [Skipper](../../story/ship.webp) and paste [Five ships](../../discoveries/gemini/pilot/01-Five-ships.txt). Five **new** designs share one sheet, all in the same paint and perspective. Three above, two below, last cell empty. Skipper is a style reference. It does not count as one of the five. A different set of decals on the same body is a failed result.
2. Start a fresh chat. Attach only [Dining-plan.png](Dining-plan.png) and paste [Dining Hall](../../discoveries/gemini/pilot/02-Dining-Hall.txt). This plan shows the camera, empty floor, exits and colour balance. It is a drawing for layout, separate from the final painted art. Keep the full original files for both jobs. Stop to compare before expanding.

This trial supersedes the four-ship pilot, grey or transparent backgrounds and the four-reference Dining Hall request for the **next** Gemini pass. Keep the [40 directions](../../discoveries/gemini/ships/SHAPES.md), the [equipment proposal](../../day-review/FLEET.md) and all earlier reference packs as history. The ship trial can proceed while the existing Shield and first card still need testing.

## How we did it before

- [Original colour and walking tests](../../../../INFO_FROM_MARC.md#L1033-L1038) used six objects on flat magenta and four views of one walking cadet. In Marc’s Drive, the **00-PROMPTS** document for Tally Station, set 06, also contains a utility shuttle brief. It asks for one front three-quarter view from slightly above on pure magenta. Keep the Drive source private.
- [Painted room rules](../../../../proposals/GMQ_Painted_Rooms_Style_v1_2026-11-28.md), [batch instructions](../../../../proposals/GMQ_Gemini_Batches_v1_2026-11-29.md) and [sheet fixes](../../../../proposals/GMQ_Gemini_Lead_Doc_2026-12-09.md) distinguish painted locations, cutouts and correction requests. Use pure **#FF00FF** for ship backgrounds and spaces inside them. Exclude pink spill, text, shadows, glows and exhaust. The background of a room is a complete painting.
- [The opening](../../connected/opening.js#L81-L105) and [the dock](../../connected/cradle.js#L22-L33) share the same view. [The KIS 07 map rotates the rocket](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L6160-L6163). Four walking directions would add work and invite inconsistencies. Do not spin a perspective dock picture flat on the map.

## What counts as a success

**Ships.** Check the count, openings, canopy scale and clipped tips. Compare the five as plain outlines and at 40–64 pixels wide, side by side. Look for Manta’s continuous wide wing, Tug’s stepped cab, Halo’s open ring, Twin’s separated hulls and Sailfin’s tall sail. A sail may disappear from above. Test that one early. Revise the structure or drop a lookalike if two still read the same. Keep the original sheet with the exact prompt, actual cell and reason for each choice.

For one favourite only, use the [single cutout prompt](../../discoveries/gemini/pilot/03-Selected-ship.txt) with the sheet. Confirm identity and clean edges against pale and dark colours. Try the actual pad, shadow and wing door at both zoom levels. Paint masks, equipment mounts, names and coloured lights stay separate. If needed request [one overhead map icon](../../discoveries/gemini/pilot/04-Map-test.txt) pointing right with the approved single ship attached. Test rotation, legibility and identification with two similar choices. Keep the first ship adding a real Shield as the gameplay check.

**Room.** The [Tally dock](../2026-12-20-dining-art/references/04-Tally-Dock.webp) and [old KIS reference](../2026-12-20-dining-art/references/02-KIS-Arrival.webp) already share exposed pipes and cool industrial metal. Leave both out of the new room prompt. Use bright pearl enamel, brushed silver, cobalt, honey-coloured sills and Earth at breakfast for KIS. Keep the illustrated shading, readable contours, camera and walking behaviour. Metal catches highlights at edges. A satin deck avoids distracting reflections under feet. Compare against Tally at tablet size.

The [room coordinates](../../connected/layout.js#L47-L78) put the back seam at 450 of 1125 pixels. Keep the bottom gap at x 808–1192, with the two open side passages leading to Engineering and Survey. Preserve the real reach points for the fridge, cook, counter, mugs and photo. Keep all of these out of the background. After a painting comes back, try existing temporary props and two walking cadets. Check thresholds from both sides, collision, depth, feet, both zooms, rotation and reload. Then try Bea facing front, the fridge closed and open, a separate mustard jar and one mug. Check optional taking and leaving. Revisit the rest of the station only after these tests.

## Reproduce and verify

From [the pilot directory](../../discoveries/gemini/pilot), run `python3 build.py`, then `python3 check.py` with Playwright and Chromium. The HTML embeds the local references and prompt text. It sends nothing to Gemini. For the owner preview serve a copy of the HTML as `kis-art/index.html` under the existing private server and check with `python3 check.py --server`. The build writes here. No server is needed to read the ZIP.

[Browser checks](checks.txt) · [Phone](390-1.jpg) · [Room on phone](390-2.jpg) · [Tablet](1024-1.jpg) · [Room on tablet](1024-2.jpg). Copied text, fallback selection, image downloads, layout and archive contents were verified in simulated viewports. Real devices, actual Gemini results, sprite edges, child recognition and a walk in the final room remain open.
