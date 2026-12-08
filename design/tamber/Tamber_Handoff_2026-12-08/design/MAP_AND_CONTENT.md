# Tamber screen layout and interactions

The IDs below are handoff IDs. Adapt their names to the repo’s conventions. The geometry, room backgrounds and exact hotspot positions are production work. `../data/world_graph.json` is the machine-readable version of these paths. In the charts, solid lines are two-way paths. Dotted lines unlock later. A one-way arrow is intentional.

## Surface plan

These twelve proposed screens stay within one playable region. The map preserves the valley visible from Pine Ridge and its triangle of routes. It adds an early fork and breaks the features across screens so the player can explore them.

```mermaid
flowchart TD
    T01[01 Pine Ridge landing] --- T02[02 Sunpine fork]
    T02 --- T03[03 Sun Terraces]
    T02 --- T05[05 Humming Houses]
    T03 --- T04[04 Upper cradles]
    T03 --- T07[07 Frost Combs]
    T05 --- T06[06 Washing stones]
    T06 --- T10[10 Spiral approach]
    T03 --- T09[09 Lantern Road]
    T07 --- T09
    T09 --- T08[08 Quiet rest alcove]
    T09 --- T10
    T10 --- T11[11 Breathing Stone]
    T11 --- T12[12 Fog ridge]
```

| Screen | What the player sees and can do |
|---|---|
| **T01 Pine Ridge landing** | Land or return to ship. Show the terraces, shadowed domes and pale knoll from a single view. Let the student choose which landmark to investigate after the fork. |
| **T02 Sunpine fork** | Inspect the three-finger-width tapping grooves and a trace of glowsap. Sign or terrain shows two clear paths to terraces and houses. |
| **T03 Sun Terraces** | Handle the spare lantern and turn the working cradle. Frost-free circles show heat from charged panels. This is where the player prepares Ilvo’s gift, even if they have yet to meet Ilvo. |
| **T04 Upper cradles** | Compare the large cradle’s four-fingered print with smaller three-finger impressions. The child-sized cradle belongs to the Curl row in this proposal. The low sun still reaches this ridge. The print can be recorded without opening a gate. |
| **T05 Humming Houses** | Compare a sounding dome with a silent dome. Find or talk to Fessk. Inspect family cords and the Curl bead. Brushing dust before finding a shelter moves Fessk to a visible nearby pile. |
| **T06 Washing stones** | Inspect the bowl worn into a washing stone and the basket left by the stream. The stream path continues to the Spiral. This is a quiet domestic discovery with no math gate. |
| **T07 Frost Combs** | Follow meltwater down the slope. See Ilvo stepping between the combs. Talk or offer the charged lantern. Open cold ground provides evidence about a poor shelter for Fessk. |
| **T08 Quiet rest alcove** | Inspect a wind-sheltered recess with a warm residual panel and no hum. Can be discovered before meeting Fessk. Offering the alcove moves the colony and restores the dome’s note. |
| **T09 Lantern Road** | Follow paired runner grooves, inspect a damaged sledge and see rest stones. The grooves continue to the Spiral. A short branch leads to the quiet alcove. |
| **T10 Spiral approach** | Look into the mist and choose to descend. The two-way surface remains available until entering the cave. The separate service outlet becomes a marked entrance after first escape. |
| **T11 Breathing Stone** | Hear a faint *tunk*. Wind indicators or dust drifting inward show the top grate draws air. This is a clue to the far ledge and a poor shelter for Fessk. |
| **T12 Fog ridge** | See something through an impenetrable bank over a second region. Record a glimpse for a future visit. The reachable valley and its quests remain accessible. |

## Cave plan

```mermaid
flowchart TD
    T10[Surface Spiral approach] --> C01[01 Entry ramp]
    C01 --- C02[02 Lantern wall]
    C02 --- C03[03 Shelves and pool]
    C02 --- C04[04 Sledge bay]
    C04 --- C05[05 Listening nook]
    C03 --- C06[06 Bridge landing]
    C05 --- C06
    C06 -.-|Repair feed and dock bridge| C07[07 Keeper’s ledge]
    C07 --- C08[08 Watch steps]
    C07 -.-|Clear the timed shutter| C09[09 Cold Store]
    C09 --- C10[10 Lift Well]
    C10 -.-|Balance the lift| C11[11 Deep Store]
    C09 -.-|Warm the service latch| C12[12 Service passage]
    C12 -.-|Unbolt from inside| C05
    C12 -->|First escape| T10
```

| Screen | What the player does and discovers |
|---|---|
| **C01 Entrance ramp** | Follow tracks down. The entrance closes on the first descent. Hear the tipping bowl. The old closure is separate from the sealed door and the outlet. |
| **C02 Lantern wall** | Tap **Hum** to brighten the niches. Match three-finger impressions and family signs. Glimpse the keeper’s ledge. Record the small Curl lantern before or after the related tile. |
| **C03 Sleeping shelves and pool** | Try the humming top. Find the bowl and its broken water feed. The repair hotspot stays here. Both sides of the near hall remain walkable. |
| **C04 Sledge bay** | Inspect and take the three candidate channel sections. Look under a spare sledge for an optional loose runner tag. Walk on to the listening nook. |
| **C05 Listening nook** | See the chasm through the grille and hear the chimes. Inspect the bench for a hidden practice tile. The optional keeper’s map points here; close inspection can find it early. The new service shortcut later joins this nook. |
| **C06 Bridge landing** | Approach from either side. An idle wheel and a water trail point back to the leak. With the channel repaired the student can try the bridge time. Successful docking keeps the bridge open both ways. |
| **C07 Keeper’s ledge** | Turn over the face-down watch tile. Its jar mark leads toward the Cold Store and its handprint links back to the Curl lantern. Inspect the frosted grate. Choose the sealed-door branch or pantry shutter. |
| **C08 Watch steps** | Inspect family records, layered seal and the four-fingered print. Try the optional glowing map panes. This area stays a side branch; the door remains sealed. Return to the ledge or revisit the listening nook. |
| **C09 Cold Store** | Enter by clearing the timed shutter. Set the keeper’s catch from inside to keep the passage available. Inspect jars, compare the share balance and find the frosted service latch with its marked socket. |
| **C10 Lift Well** | See the Deep Store, inspect manifest and scale, prepare the counterweight and select carry stones. The manifest exposes the warming insert’s weight before descent. Choose reset from the upper control if the setup is wrong. |
| **C11 Deep Store** | Find the matching insert. Use the exchange shelf before returning with the cargo. Put an item down and restore the earlier load if the lift needle is off balance. The lift is the return route. |
| **C12 Service passage** | After riding back up, fit the insert into the service socket in C09 to thaw the latch. In C12 open the side bolt to C05, inspect the optional upgrade locker, or continue to the surface outlet in T10. Re-enter through the marked outlet after first escape. |

The player can explore the two front routes in either order, approach the bridge before finding spares, and visit the archive before the Cold Store. Cave completion is reaching the service outlet. The surface return path and optional secret outcomes are separate flags. The game should preserve the ability to pause, resume and recover from failed actions. A secret or unfinished surface quest never blocks the intended escape.
