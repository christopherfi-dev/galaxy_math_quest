# Tamber · Night Hall room map and puzzle plan

Working design · 8 December 2026

The Night Hall is one substantial adventure on Tamber. The surface still has its own exploration and room to grow, with up to twelve surface screens as a planning target. The cave plan below uses twelve screens of its own. The bridge divides the cave into two large areas, and the branch off the far ledge can be explored before tackling the lift.

**Two main math problems are in development.** The bridge is worked out on paper. The lift has a strong mathematical structure from Claude’s Part Two and a worked example below. The lift’s cargo, return goal and exit are working proposals. The share balance introduces the lift’s idea. Counting archive niches, matching symbols and finding handprints can remain discoveries. The earlier backlit-map puzzle is a reserve idea. It adds no third required task to this route.

## Where students can walk

The diagram shows a proposed screen layout. A solid line is a two-way local path. Dotted lines show crossings or shortcuts that open as the world changes. The Spiral approach is on the surface. Screen 01 picks up on the descending ramp and door.

```mermaid
flowchart TD
    E[01 Entrance ramp] --- W[02 Lantern wall]
    W --- P[03 Sleeping shelves and pool]
    W --- Y[04 Sledge bay]
    Y --- N[05 Listening nook]
    P --- B[06 Bridge landing]
    N --- B
    B -.-|Dock and latch| F[07 Keeper's ledge]
    F --- A[08 Watch steps and sealed door]
    F --- C[09 Cold Store]
    C --- L[10 Lift Well]
    L -.-|Ride the lift| D[11 Deep Store]
    C -.-|Release the service latch| X[12 Service passage]
    X -.-|Unbolt from inside| N
    X --> O[Surface outlet]
```

You can reach the bridge via the pool or via the sledge bay and listening nook. At the far ledge you can examine the tile, investigate the sealed door, or follow the draft to the store. The lift carries you down and back. Once the service passage opens, it connects the far side to a familiar nook, forming a second loop. The entrance door remains a separate landmark from the four-fingered door and the proposed surface outlet.

## Room by room

**Drafted** means Claude’s text describes the space or its interaction. **Glimpsed** means the draft shows the location but has yet to develop what happens there. **Proposed** means the room or action is added in this plan. These are design statuses.

| Screen | What the player can do | Discovery or thing to keep |
|---|---|---|
| **01 · Entrance ramp — drafted** | Follow the wheel ruts downhill. See the entrance close on the first descent. Hear the repeated *tunk* from inside. | The ruts match the surface sledges. No action in the entrance is a requirement for the bridge. |
| **02 · Lantern wall — drafted** | Try the Oshari hum and watch the light spread. Look for family signs and three-fingered prints. Glimpse the far ledge and its sealed door. | Find the small curl-family lantern here first or match it later to the first-watch tile. A journal sketch can preserve the association. |
| **03 · Sleeping shelves and pool — drafted** | Examine the mats, family sections, and tipping bowl. Trace the channel toward the chasm. | Try the child’s humming top here as an optional interaction. The bowl’s movement explains the *tunk* heard elsewhere. |
| **04 · Sledge bay — proposed** | Follow the runner grooves into a small loading bay. Look underneath a spare sledge and take the path along the wall to the listening nook. | Optional loose bronze runner tag. Keep its shape and find location in inventory. Any use on another world remains open. |
| **05 · Listening nook — proposed** | Look through a barred view toward the chasm and listen for the different chimes. Walk on to the bridge landing. | Notice how the far arm passes the grate. The service shortcut can later open into this spot. |
| **06 · Bridge landing — drafted** | Examine the notches and water channel, set a minute on the control and watch both arms. If you arrived via the nook, follow the channel back to the bowl when curious. | Main puzzle 1. Lock the bridge once and keep it open for return trips. |
| **07 · Keeper’s ledge — drafted** | Turn the fallen tile over, hum to the large lantern, go down the watch steps or follow the draft through the jar-marked doorway. | The child’s print matches a lantern across the bridge. The jar mark connects to the Cold Store. Both connections can be recognized after visiting either location first. |
| **08 · Watch steps and sealed door — drafted** | Examine the archive niches and layered glowsap seal. See the four-fingered print up close. The route back to the ledge stays open. | Compare the stacks and layers. Their match suggests repeated maintenance over many Long Nights. Record the print as an optional clue. The door’s contents and the person behind the print remain open. |
| **09 · Cold Store — drafted, with a proposed exit control** | Try the share balance and feel what happens when the floor flaps let in more or less cold air. Inspect a frozen service latch with a socket for a warming insert. | The balance teaches heavier, lighter and level through motion. A matching insert symbol provides a reason to look below. The flaps are optional. |
| **10 · Lift Well — drafted** | Inspect the platform, counterweight, crank and balance needle. See the lower store and the label for the service insert. | Main puzzle 2. The proposed label makes the return weight available before the player chooses their load. |
| **11 · Deep Store — glimpsed, play proposed** | Visit the original stores below. Find the marked keeper’s warming insert, weigh or check it and exchange it for stones before cranking back up. | The insert is proposed as a local quest tool. Supply jars and the heap of exchanged stones show how the Oshari moved food. |
| **12 · Service passage — proposed** | Bring the insert back to the Cold Store and fit it to the matching latch to thaw it. Discover the passage. Unbolt a shortcut to the listening nook or continue to a surface outlet. | A sheltered locker can hold the optional ancient ship upgrade. Its form, equipment slot and battle effect need a separate game design decision. |

## The rules children can learn through play

- **Walk, look, try and return.** Where the map is open, the child can walk in either direction. The bowl, lanterns and tile can be found in different orders. Discovery changes what the child knows. The bridge responds to the machine setting without checking whether the bowl scene has been visited.
- **The cave clock advances in a preview.** The player chooses the target minute at their own pace. The double chime can be heard during the preview, and matching visual indicators carry the same information. The gate stays shut while the preview runs. A successful first shared return is then latched as the real crossing.
- **The world keeps what the child changed.** The bridge stays latched. Clues and collected items persist across rooms and sessions. Optional discoveries remain available after the escape. The service bolt can first be opened from inside room 12. Mark the surface outlet when reached so return is possible. Entering an already explored cave need not replay the initial trap.
- **The lift has separate states for setup, boarding and return.** The child can inspect both sides of the balance before moving. Keep the brake locked if the intended ride would be unbalanced. Offer a reset to the loading position before boarding so the counterweight can be changed. At the lower landing, cargo can be set down and the original load restored. Backing out costs time in the adventure rather than a lost object or a restart.
- **Secrets and progression have separate outcomes.** The runner tag and handprint are optional. The four-fingered door stays sealed in this adventure unless a separate story decides otherwise. The student can complete the escape without collecting the optional ship upgrade. Possible cross-world uses remain clearly unassigned.

## What must happen to escape on the proposed route

```mermaid
flowchart TD
    I[Enter the Night Hall] --> B[Find the first shared bridge return]
    B --> F[Cross to the keeper's ledge]
    F --> L[Plan the lift load for both directions]
    L --> D[Retrieve the warming insert]
    D --> C[Return the insert to the Cold Store]
    C --> S[Open the service passage]
    S --> E[Reach the surface]
    S -.-> U[Inspect the optional upgrade locker]
```

The return up the lift remains part of the challenge because the service latch and the entrance to the passage are in the **upper** Cold Store. The Deep Store has a return landing. Screen 12 has a way outside and a shortcut back to an old room. Symbols on the visible insert label and the Cold Store socket give the player a reason to connect them.

### Math 1 · When do the bridge arms first dock together?

The near arm returns every 6 cave minutes and the far arm every 8. Each arm has its own dock. Minute 0 is the start with the gate shut. Ask for the first return after the start.

| Trial minute | What the child sees |
|---:|---|
| 12 | Near arm at its dock. Far arm halfway through its second turn. |
| 14 | Near arm two notches after its dock. Far arm two notches before its dock. |
| 24 | Both are at their docks for the first time after the start. The player can lock the bridge. |
| 48 | Both dock again. Acknowledge that the pair lines up and invite the child to find the earlier shared return. Give this feedback without charging it as one of the two misses. |

Use two unsuccessful guesses with the same pair. After the second, the teaching wall lets the child find the first match on rows of returns for 3 and 4. They meet at 12. Then a new bridge setting such as 6 and 9 gives a first return of 18. The new pair checks whether the child can find the match when simply multiplying the two intervals gives a later return.

### Math 2 · What counterweight lets you bring the insert back?

**Checked example, pending a playable trial.** The empty platform is 12 units. The explorer plus gear is 20. The insert is 4, visible on the upper manifest and marked on its carrier below. The player can use the balance to check the explorer’s load or inspect a clear readout. The counterweight bin is accessible above while the platform is below.

| Move | Counterweight | Platform side and consequence |
|---|---:|---|
| Raise the empty platform | 36 | Empty platform weighs 12. The brake lets the player bring it up to the boarding position. |
| Ride down with spare stones | 36 | Platform 12 + explorer 20 + removable stones 4 = 36. The player can crank the level lift down. |
| Exchange stones for the insert | 36 | Leave 4 units of removable stones and take the 4-unit insert. The total still equals 36. Crank back up with it. |

A bin loaded to 32 can carry the explorer safely down and back with no cargo. Adding the insert makes that platform side 36. The unbalanced needle explains the problem and preserves the option to leave the insert, go back up and reset. Accept any physically valid plan under the displayed rules. For instance, a bin of 40 with 8 units of removable ballast also works if those stones are available and the player leaves 4 at the bottom. Numbers alone do not open the gate. Students set up the balance and see the consequence.

## Fog and possible links elsewhere

For now Tamber is a planet with a playable valley. A moon presentation is still a setting option. Preserve visible access to the existing valley and cave if the main adventure is available at this stage.

The proposed longer mystery is an **impenetrable bank of fog over a second surface region**, visible from a ridge. A shape or light can give players a reason to remember it. An expedition elsewhere can eventually supply a way to clear the fog and reveal that region. The runner tag or the recorded four-fingered print could be useful when we know more about the rest of the game. Their purpose can remain open in the world notes. The currently planned cave route depends on local clues and equipment. The fog gives players a reason to revisit Tamber without making the valley group all of its activities around the cave. Keep a separate surface plan for activities such as restoring the houses’ chord and following the sledge trail, with their own outcomes.

## Paper checks and source basis

The proposed map has a near-side loop, two approaches to the bridge, a far-side fork, and a loop that opens after the insert is returned. Both pre-bridge routes reach the controls. The Watch Steps are a side branch with a return path. The Deep Store is reachable through the lift and the exit is reached after returning to the top. No optional clue, secret item or action elsewhere is required to escape by that route. The routes and sample arithmetic can be checked on paper. A playable test is still needed to check whether children can read the clues and understand the feedback.

The source for the entrance, water clock, bridge and far ledge is *The Night Hall Part One 2.pdf*. The source for the first-watch tile, Watch Steps, Cold Store and lift is *The Night Hall Part Two.pdf*. The surface features come from *Tamber Surface The Valley.pdf*. The sledge bay and listening nook, playable Deep Store, warming insert, service passage, upgrade locker and fogged region are new proposals in this plan.
