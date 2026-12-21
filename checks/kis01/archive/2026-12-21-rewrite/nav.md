# Survey and Navigation · Quest self-review

I checked the [review rows](../2026-12-21-text-review/nav.tsv) against the painted guest at f15b00c. KIS-01 and KIS-03 remain open. No change to saved fields, accepted answers, attempts or credit.

* Survey now says “Pack just enough water to land with none left” before entry. Each later flight repeats the goal. A safe landing with spare drops is acknowledged and earns no lamp. The homeward supply still allows exactly 40. The Engine task is complete at the third correct landing. “Refill the tank” became an invitation to replace the water used on all three flights. The invitation stays above Help and errors.
* Cargo explains who needs the starred crates, why the lift matters for Power Bay and why exactly seven crates and 30 tons matter. “Parts” and “Cells” became “Spare parts” and “Power cells”. Weights say “tons”. A missing star takes priority over adding weights, even after a measured load. The reader says the count and speaks the swap as a question.
* Fuel gives spare fuel a use on a practice trip. “Possible” and “Warning” became “Reached Voltara” and “Stopped early”. The summary names the actual stop on phones. Arrival bars use the same 100-unit scale as the tank. Speech covers the stop, readings, draft and feedback without reading the keypad. After an error the Help button offers the hint again.
* Bea and the map both introduce the missing drone. Opening the map without plotting leaves no claim of saved marks. The first correct spot explains the number pair. The wrong-height cue counts from the bottom of the blue line. Bea keeps listening after the last photo. The cadet has found a place and Scout remains missing.

## Integration and limits

Keep existing data attributes. Replace Survey’s “Look back” with “See my landing” or “See my flight log” according to the saved screen. Other changed controls include “Watch again” (“Water used” with reduced motion), “Show result”, “Replace water”, “Open Scout’s map”, “Back to Scout’s map”, “Next pair”, “Clear my tap” and “Clear the blue line”. Update the shared wrong-height assertion from “Move 1 down” to “bottom of the blue line”. The Conductor owns Bea’s question in pack.py.

The current revision shows reduced-motion subtractions after a failed flight or on request at landing. Full replay history for every attempt (161) and a keyboard alternative to the SVG plotting surface (115) remain separate design work. The Survey desk has no built-in reader. Check speech on an iPad and ask pupils for first predictions.

## Checks

All four model suites passed. The activity check.py tours used temporary builds and simulated Chromium touch at 390 × 844, 768 × 1024 and 1024 × 768. Cargo also covered 320 × 568, 375 × 667 and 844 × 390. The first 320 run overflowed. Moving stars next to the crate pictures and tightening the smallest layout brought all six runs within bounds with 44 px targets. [Focused prompt checks](nav_check.py) use synthetic speech capture and temporary builds. Connected journeys belong to integration.
