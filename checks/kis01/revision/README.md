# Private KIS development

**23 December 2026.** Marc authorised fixing the audit findings and restoring features used by his class. The [student client](../../../docs/index.html) defines how the features work. The [F/G comparison](../archive/2026-12-23-student/README.md) shows what was missing. Work in this directory. Keep the [regression checklist](../ROADMAP.md#keep-the-class-game-working) with each change. The student game, accounts and published test stay untouched.

## Build and run

From this directory in a full checkout, use Python 3 and PHP CLI 8. The build reads the frozen [F/G guest](../archive/2026-12-23-fg/Station.html) and the student HTML blob from Git. It needs no network, classroom API or credentials.

```sh
python3 -B build.py
python3 -B classmates.py --directory . --port 3000
```

Open the local server on port 3000. Use two separate browser profiles for two anonymous players. Two tabs of the same profile share a pilot and pause if one falls behind. Classmate play uses the original PHP battle rules with temporary seats. The server serves the two game pages and the local images needed for flight. It stores no class logins. A standalone static copy has computer play only. Keep both HTML files together. An authenticated preview is for Marc alone.

## Source and responsibilities

- [Station](station.py) and [layout](station.css) expose the actual My ship and My cards buttons, dot, card book and reading controls. [Launch Bay](launch.js) adds the physical training screen. The flight desk and My cards provide other entrances. Typing `battle` takes the cadet through real doors.
- [Classmates](classmates.py), [browser bridge](classmates-bridge.js) and [PHP adapter](classmates-guest.php) connect the existing game to isolated practice opponents. Keep the original battle count and friendly rules.
- [Flight](flight.py) runs the student flight client with external connections disabled. Save the painted KIS rooms separately from Tally Station while away.
- [Rooms](roomfix.py) addresses approaches, encounters, labels and Shield controls. [Discoveries](discoveries.py) restores optional finds, inventory actions and the Cargo floor. Keep the rewards separate from the 15 job marks.

## Evidence

Integration and checks are in progress. Preserve the existing [before report](../archive/2026-12-23-fg-audit/README.md) for comparisons. Marc retains the choice of Dock grouping, the Energy Grid practice decision and acceptance of the room revision. No release or real pupil testing is authorised.
