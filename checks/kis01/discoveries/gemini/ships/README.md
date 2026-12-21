# KIS ship art trial for Google Gemini

**Draft · 21 December 2026** · [The first prompt](06-Manta.txt) · [40 concepts](SHAPES.md) · [Design and playtest](../../../day-review/FLEET.md) · [Download the pack](KIS-Ship-Trial.zip)

Use the existing [Skipper](../../../story/ship.webp) as ship 01. The trial adds three original outlines in the same colours. There are no new paintings in this package yet. Work on one picture at a time. Start with Manta. Stop if the camera, canopy size or painted finish feels wrong beside Skipper.

1. Attach [01-Skipper.webp](../../../story/ship.webp) and [02-Dock.jpg](../../../archive/2026-12-21-roadmap/visit/014.jpg) to Gemini. The dock is an anonymous guest screenshot showing the scale of the pad. The first picture supplies the art style.
2. Paste [06-Manta.txt](06-Manta.txt). Keep the entire wing on the page. A flat grey background is fine if Gemini cannot produce real transparency. Verify the edges on dark and pale colours before accepting any cutout.
3. When Manta works beside Skipper, try 16-Tug and 26-Halo from the ZIP, each with the same two references. Save the original outputs, prompts, selected versions and rejected examples with reasons in GitHub. Check Halo’s gaps carefully.
4. Match all four to the same pad and test them at small map size. Ask children to find the one they chose among the others. Try a second player with the same hull. Check the under-wing door and shield addition before growing the selection.
5. The ZIP includes 36 more draft prompts under Reserve. Review in small groups. Replace any lookalikes. Keep all child-facing names in the game’s existing name system.

The reference measures 960 × 464 pixels with the nose towards the lower right. For production, trim and align each accepted transparent master by its supports and cockpit, preserving aspect ratio. Add space around tall or wide shapes as needed. Use a separate paint mask, anchor points for equipment and a simplified map silhouette. Make the small icon from the approved shape. Re-generating the same ship independently for each use risks losing the design.

Rebuild the archive with `python3 pack.py` from this directory. The prompt source is [the template](template.txt) plus the numbered lines in SHAPES.md. The package contains project references only. No artwork has been sent to an outside service.
