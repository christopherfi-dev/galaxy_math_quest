# Let the child find a way through

**23 December · Design recommendation for Marc.** Keep all 15 working activities and their code-drawn screens. Fix a screen if it gets in the way of playing. Spend the next effort on what the cadet can discover by moving through the rooms. Keep the toast, crumbs and missing boot. Leave longer conversations and more character art for later.

## Why the passage first

In [Tally](tally.txt) the Observatory door was locked. A tap on a vine-covered vent took the cadet there with the power still off. The map gained a connection only after the discovery. The child learned a way into a place they thought they couldn't reach.

KIS already has a good surprise. A child who moves the crate can end up coming out through the floor of a familiar room. In [Survey today](grille.jpg) the paper flutters first and the game says “You can’t reach the handle from this side.” That explains a connection the child has yet to find.

| Choice | Proposed result |
| --- | --- |
| Inspect Survey first | A plain floor grille. No flutter, arrow, handle, ladder or destination in its description, Actions, Hint or map. An ordinary description still works on tap and aloud. |
| Move the crate at the Dock | Let the cadet walk around it. It slides over the scuffs and reveals steps. In the dark let the child peer in and retreat. |
| Look behind the Shield Bay poster | One switch. A distant hum and a visible change at the switch. No room name. If pressed first, a thin line of light now shows beneath the crate back at the Dock. |
| Explore below | Keep the boot prints, chest and badge. Lift the latch in the Old Store. Climb out in Survey. Let the cadet use the ladder both ways afterwards, including after a reload. |

An independent AI Quest designer suggested repeating the tiny ship already on the tunnel lamp, on a tag beneath the crate and inside the poster. Try that detail on close inspection if players find both objects but cannot link them. Keep the room view quiet. No extra possession or conversation is needed.

## Keep the decisions, simplify the controls

1. Tap a thing to walk over and examine it. Offer ordinary physical actions such as opening, moving or looking underneath. Hide discoveries behind those actions. Keep generous tap areas.
2. At a visible obstacle, offer **Try something from your Bag** whenever something is carried. Show everything carried in its usual order and allow cancel. In [Tally’s locker test](tally.txt) the option appeared with just a cup. The cup stayed in the Bag when it failed. No hint that a key card was missing.
3. Keep **Bag → item → Use → tap a target** as well. Both directions must give the same response. Wrong attempts can teach something about the object. Never select the solution, consume a wrong item or unlock a special menu only when the correct pair is present.
4. Keep an optional list of visible things, directions and typing for small targets and access. The two [earlier players](../2026-12-23-keep/README.md#two-independent-players) needed that list. Let experienced players keep their commands. Check equivalent outcomes before moving the larger verb list out of the usual path. No change to Tally.

**One bug to fix first.** [Actions → Look behind → poster](actions.jpg) says there is nothing there. In the same visit, [tap poster](tap.jpg) and [Look behind it](behind.jpg) reveal the switch. The [generic search](../../../../mechanics/shell.js#L173-L184) misses the [specific interaction](../../discoveries/story.js#L209-L215). A good hunch should work either way.

## Then try one puzzle that crosses rooms

The [note](note.jpg), stack and moon locker are all at the Dock. Try putting the moon-stamped delivery slip under a tray in Dining. A sketch shows the stack beside the ship, with the loose crate crossed out. A short line explains why the number matters. “I use the size of my last delivery for my locker code.” Let a child read it again, count the actual stack back at the Dock and try the code in any order. Preserve each saved stack and opened locker. Keep the magnet inside and disguise the grate and well in Shield Bay. Never require finding the paper to enter a valid code.

Bring Cargo Load onto the floor next. Use the existing [eleven crates and scale proposal](../2026-12-23-keep/README.md#start-with-cargo-load). Keep sightlines from the doorway, let cadets walk around the load and behind a stack, and let sending seven crates actually clear the route. Leave space for the rolling chair and its hidden bolt. Reserve wall space for equipment that belongs there.

## Evidence and limits

[Offline KIS touch check](compare.py) · [Output](kis.txt) · [Tally fixture check](tally.py) · [Output](tally.txt). Both used recorded Pages revision bb59f357 at 1024 × 768 in Chromium. Tally used temporary room and inventory setups with reading delays off. KIS used ordinary walking, taps and the Actions list with reading enabled. This was analysis, with no game changes or new student play.

Before releasing a change, try both discovery orders, a wrong tool, leaving, returning and a save from before the change. Verify the four original finds on the chest route and the one chest card independently of taking the badge. Preserve existing rewards. A fresh player gets no solution or named destination. Observe what they choose to investigate, whether they remember the connection and whether a child who misses it can still finish training. Test both iPad orientations first, then phone. Stop for Marc to play.
