# The Far Door

A proposed Galaxy Math Quest cave adventure · 6 December 2026

A descent leaves the player on a lower ledge when an old section of the entrance ramp drops away behind them. Across a chasm they can see the mark for a way out. Reaching it means getting an old bridge working and following the cave’s maintenance route back to daylight. The lantern shows the first footpath and the player always has enough light to navigate. The wider planet can introduce the cave through a landmark, a rumor, or an existing lantern quest. The exact location can be chosen after checking the planet map and lore.

The cave has its own map and progress. The player can choose where to investigate within each half. The bridge and the exit shutter are physical obstacles along the escape route. Opening them changes the map permanently for that visit. The ancient ship upgrade is an optional discovery beside the way out.

## Room map

Room numbers are for planning. Players discover names and draw in connections as they explore. Walking paths are two-way after opening. The old entrance ramp remains broken.

| Room | What the player can do or learn | Walk to |
|---|---|---|
| 1 · Fallen Ledge | See how the ramp broke. Follow a surviving path below. | 2 |
| 2 · Near Junction | Read signs for the supply store, relay and survey room. An old service gate has its latch on the other side. | 1, 3, 4, 5. Also 7 after unbolting. |
| 3 · Charge Store | Inspect the supply shelf and choose how many charged cells to carry from the stock of twenty. Spare trays sit on the relay itself. | 2 |
| 4 · Lower Relay | Inspect the three trays and fit cells. The charged relay raises the relay-side shutter, unlocks the collar cabinet and powers the bridge. | 2 and, with power, 6 |
| 5 · Survey Room | Find the eight-metre gap on a scaled maintenance drawing. The drawing marks four metres of bridge already extended. | 2, 8 |
| 6 · Bridge Workshop | Retrieve the portable stop collars that limit how far the bridge extends. The available collars are marked 2 m, 4 m and 6 m. | 4, 7 |
| 7 · Service Passage | Slide the bolt to open the shortcut to the junction. The passage also leads to the bridge. | 6, 8. Also 2 after unbolting. |
| 8 · Chasm Deck | Inspect the bridge and its far receiver. Fit a collar and extend the bridge until it docks. | 5, 7. Also 9 after docking. |
| 9 · Far Landing | Cross, look back across the route, and see light through cracks farther up. | 8, 10 |
| 10 · Far Junction | Choose the route to the map room or the lantern gallery. Both lead to the mirror chamber. | 9, 11, 12 |
| 11 · Map Room | Find a diagram linking the light receiver to the exit shutter. A fork-marked handle hangs partly hidden under a bench. | 10, 13 |
| 12 · Lantern Gallery | Look at old pictures of the builders sending light around corners. Through a slot behind a fork-marked panel, glimpse the lens. | 10, 13. Also 15 with the handle. |
| 13 · Mirror Chamber | Turn two mirrors to send the beam to the receiver. Watch the exit shutter latch open. | 11, 12. Also 14 after opening. |
| 14 · Exit Landing | Walk the last slope toward daylight. A sign points back to the lantern gallery and its equipment locker. | 13, 16 |
| 15 · Survey Vault | Use the handle found in room 11 to enter from room 12. Take the Survey Lens and see a short recorded demonstration of how its builders used it. | 12 |
| 16 · Daylight Shaft | Climb out, close the escape journal entry, and mark the surface opening for return visits. | 14, surface once reached |

The near side has a circulation loop through the survey room, chasm deck, service passage and workshop. The player can explore that loop from the chasm end before powering the relay, but the collar cabinet inside the workshop still requires power. The far side has a shorter loop through the map room and lantern gallery, with the mirror chamber at their meeting point. Each loop connects a thing the child can find to a place where it matters.

```mermaid
flowchart TD
    J[Near Junction] --- P[Charge Store]
    J --- R[Lower Relay]
    J --- S[Survey Room]
    S --- C[Chasm Deck]
    R ---|Powered shutter| W[Bridge Workshop]
    W --- G[Service Passage]
    G --- C
    G -.-|Shortcut after unbolting| J
    C ---|Docked bridge| F[Far Landing]
```

```mermaid
flowchart TD
    F[Far Landing] --- J[Far Junction]
    J --- M[Map Room]
    J --- L[Lantern Gallery]
    M --- T[Mirror Chamber]
    L --- T
    L ---|Handle from Map Room| V[Survey Vault]
    T ---|Receiver opens shutter| E[Exit Landing]
    E --- S[Daylight Shaft]
```

The Fallen Ledge is the one-room approach to the Near Junction. It is omitted from the first diagram to keep the loop easy to read. The two cave maps connect at the bridge between rooms 8 and 9.

## What the player actually figures out

### 1. Restore power with equal groups

At the relay, the child sees three empty four-slot trays. Looking at the switch shows why the adjoining door is shut. The relay-side shutter and collar cabinet have no power. The child can count the slots, choose a number of cells to bring, or pick up the supply from the store first and try it here. Filling each tray lights one indicator. Three trays of four cells use twelve cells. Taking too few leaves visible empty slots. Installed cells stay in place during the return trip. A child who brings more than twelve keeps the spares in the supply bag and can see that only twelve fit. Trays accept cells by direct placement, by a tap to fill one group, or by a group quantity selection. This keeps the activity usable for a child who can already see the grouping.

The first visit to the relay gives the player a specific reason to return to the store. A child who goes to the store first can gather cells without unlocking a dialogue flag. Both routes use the same objects and mechanism.

### 2. Cross the chasm with complementary lengths

The chasm deck has a four-metre section already out. From the survey drawing, the child can see eight one-metre intervals between the near anchor and the far receiver. The workshop holds three collars for extending the deck by two, four or six more metres. The same brass stripe pattern marks one metre on the drawing and preview, so children can align the lengths without relying on a written equation.

The child can carry one collar or bring the set. At the deck, previewing two shows a two-metre gap. Previewing six shows a two-metre overlap with the wall, with the catches out of alignment. Adding four puts the catches at the receiver. The child commits only after seeing the dry preview. At eight metres total, the bridge docks and stays open in both directions. Players can read the drawing or learn from fitting and comparing. Visiting the Survey Room never sets a required knowledge flag.

For a child who wants support, the game can use three questions in order. “Where does the bridge have to end?” “How much bridge is already out?” “How many more marks get it to the receiver?” The story allows counting and testing. A learning record, if used, distinguishes an initial estimate, a checked construction and an assisted solution.

The physical object that gets the player across is the **four-metre stop collar**. It makes sense as a workshop tool because the same type of bridge can fit different spans, and the collar sets the next extension. The blueprint explains this once with a drawing of the mounting slot and a metre scale.

### 3. Turn the light to open the far door

The far side introduces a different relationship. A source shines right across a top-down room. A first mirror can send its light up or down. A second mirror, directly above it, can turn the rising beam left or right. The exit receiver is to the right of the second mirror. Quarter turns of the mounts flip the diagonal orientation. The successful path has two right-angle bends, up and then right, and ends at the receiver. The locked shutter is wired to light up and latch open when the receiver is lit. A bad route hits a visible wall, so the player can see where to adjust.

The room can be read visually through turn and direction language, with 90° labels available if they fit the class’s learning sequence. A preview before turning can ask the child to point to where the beam will go. For display or implementation, use a 5-by-5 grid with the source at column 1, row 4, mirror one at column 3, row 4, mirror two at column 3, row 2 and the receiver at column 5, row 2. Rows increase downward. Both mirrors finish in the rising diagonal orientation `/`. Start both in the opposite orientation `\` so the beam first hits the lower wall. The two decisions are part of a single short activity.

## The hidden upgrade

The builders used the lens to turn light through angles that the old fixed lamps could not reach. A mural in the lantern gallery shows this in use below ground. Nearby, the equipment locker bears a fork-shaped emblem. The same emblem marks a handle stowed under the Map Room bench. Looking under the bench before finding the locker works. Looking at the locker gives a clue about the handle and the adjacent room. Installing it opens the vault, and the child takes the lens.

A ship workshop can recognize the Survey Lens as a weapons upgrade candidate and fit it after the player is back outside. The proposed gameplay role is to affect how an attack is aimed once an opposing ship has exposed parts. The effect, availability, slot and costs depend on the existing battle rules. The story payoff is finding a real piece of the builders’ technology, and the ship payoff is something to fit and try. A child who heads straight out sees the exit, keeps their progress, and can come back for the vault.

## Two ways to play the same opening

**Chasm first.** Walk through the Survey Room, see the gap, and follow the exposed linkage into the workshop, where the collar cabinet is dark. Read the link to the relay. Unbolt the passage to the junction, inspect the three trays, collect twelve cells, and power the cabinet. Bring the collar to the deck. The player learns what each tool is for before picking it up.

**Supplies first.** Pick up cells while exploring the store, discover where they fit at the relay, and open the workshop from that side. Inspect the collars and unbolt the junction shortcut. Cross after choosing the extension using the scale or the bridge preview. The player finds useful things before knowing what they do.

Across the chasm, a child can go to the mirror chamber through either arm of the loop, find the lens before escaping, or return to it later. The plan keeps the core progression reversible. Fitted cells and both open routes persist. A player can recover from a wrong collar selection on site if carrying a second collar, and the workshop remains reachable if they need to return. Quest tools placed down remain on reachable floors. An item recovery action returns a misplaced tool to its original rack. Quitting and resuming retains the cave position and progress. A classroom version can offer a return-to-camp option with a clear resume point.

## Paper audit and first build

| Test | Result expected from this plan |
|---|---|
| Visit relay before store, or store before relay | Both orders can fill the trays. Travel follows a concrete need. |
| Enter workshop from the deck while power is off | The cabinet stays shut, but the passage and the exit back to the chasm are clear. |
| Try all collars | Total spans of six, eight and ten metres produce a shortfall, docking and overlap respectively. |
| Turn one mirror while the other still faces the wrong way | Turning the first only sends the ray to the left wall via the second mirror. Turning the second only leaves the ray at the bottom wall. Either order can reach the final receiver. |
| Find the handle before seeing the locker | The handle can still be used later and its mark ties the two rooms together. |
| Ignore the Map Room and the vault | The lantern gallery still leads to the mirror chamber. The player can reason from the beam and open the exit. |
| Reopen after a break or leave with the lens still in the vault | The last solved routes stay open. The lens remains available for one recovery. |

The likeliest design failure is a child who does a lot of walking while unsure what to try. The first prototype can use six plain rooms. Build the junction, store, relay, survey room, workshop and chasm deck, with the deployed bridge as the endpoint. Include the existing commands for walking, looking, taking and using if they fit. Test whether a child can identify the missing power at the cabinet, recognize how the cells are grouped, and explain what a collar changes after looking at the deck. The full map adds the entrance ledge, the service shortcut and the eight destinations across the bridge. Three core interactions give a full escape route. Quiet rooms, clues and an optional worthwhile discovery provide the rest of the exploration.
