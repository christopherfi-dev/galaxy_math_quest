# Pomberra: the five jobs of the Pod Run, their numbers, and their help

**Date:** 10 December 2026. **From:** the Numerix writer. Everything is **[Proposal]** unless marked.
**Standards** [Source: the conductor's job, 10 December]: 3.OA.1–7; 3.OA.8–9 where they fit; 3.NBT.3.
**The rule for every job** [Source: the conductor]: "Equal groups, arrays, sharing, and the unknown in a multiplication fact must come from the world's own machinery, not from a worksheet."
**Checked by:** `checks/pomberra_numbers_check.py` (10,000 seeds, every case listed). The numbers below are recomputed there.

## Where the maths lives in the world

| Maths | The world's machinery that makes it |
|---|---|
| Equal groups (3.OA.1) | Pods grow in clusters of the same size on each tree. Ondervale's families each plant one full row. |
| Arrays (3.OA.1, 3.OA.3) | A crate's cells: wooden dividers make rows of the same length. A grove row is ten trees. |
| Sharing (3.OA.2) | The sacks must go equally on the carriers (one carrier overloaded tears the moss or tips the boat). |
| The unknown factor (3.OA.4, 3.OA.6) | "How many crates?" and "how many clusters fill a crate?": the size of a group is known, the number of groups is not. |
| Two steps (3.OA.8) | Crates, then sacks in a crate, then all the sacks. |
| A ten-times row (3.NBT.3) | Ondervale's rows are ten holes long, so the order is families × 10. |
| Patterns (3.OA.9) | Optional: the crate tally on Tamsin's ledger goes up in the same step each time. Not a job by itself. |

No line, sign or opening names the maths. Querrans say loads by their parts ("three sacks of six"): that is their way of speaking, not a lesson.

## The child's numbers (one set per child, from the seed)

| Name | Meaning | Values | Where the child finds it |
|---|---|---|---|
| f | Ondervale families | 6, 7, 8 or 9 | Family marks scored on Ondervale's message (the game draws them) |
| 10 | Holes in a row (one pod each) | always 10 | A grove row on PM02 (count the trees; every row is ten); Gisla: "Every tree in it was one pod in a hole… their rows are as long as ours" |
| R | Rows of cells in a crate | 2, 3 or 4 (5 cells in a row) | The crate in the picture (the game draws the cells) |
| p | Pods in a cluster | 2, 3 or 5 | Look at a cluster |
| k | Pods in one bundle sack | divides the crate; less than a crate | The red mark on the weighing hook (a sack heavier than k pods drops the pointer past it) |
| d | Carriers on the chosen route | from the route | Fenn (sproddles), the jetty (boats), the walkers who come (moss) |

**The rules that keep every answer whole:**
- The order is T = 10 × f. A crate holds C = 5 × R. C must divide T: so R = 3 only when f is 6 or 9, and R = 4 only when f is 6 or 8. R = 2 works for every f.
- p divides C (so clusters fill a crate exactly). k divides C, with 2 ≤ k < C, and the sacks from one crate (C ÷ k) are never the same number as the crates (T ÷ C), so N4's two miss lines never clash (this drops one case: f = 8, R = 4, k = 5; found by the slice-2 check).
- Sacks S = T ÷ k. The carriers d share S equally, 2 ≤ d ≤ 10, and each carries at least 2: no more than 5 on the moss (walkers), 8 in a boat, 6 on a sproddle (one sack on each notch of the ring).
- Every product stays at or below 100. Every quotient is a whole number at or below 10, except S, which the child reaches in two steps.
- The check shows every route has at least one d for every child's set of numbers.

## The jobs

### N1. The order (PM02; 3.OA.1, 3.NBT.3)
**Story reason:** Gisla Pundy reads Ondervale's message aloud: "A full row for each family. Not a pod short." She holds up one pod: "One pod in a hole, one tree. That's planting." (This settles that a row of ten trees needs ten pods, not ten clusters.) The families are not written as a number: Ondervale scores one mark for each family, its old way. Gisla has a grove of sick pickers to see to, so she asks the child to count what to send.
**What the child does:** counts the family marks on the message, counts a grove row (ten trees), and sets the order on Tamsin's tally board (the game's number dial, in the side panel).
**Answer:** T = 10 × f (60, 70, 80 or 90).
**After a miss, the line says what the answer did:**
- f + 10 → "That's a pod for each family and one more row. Each family wants a whole row."
- f → "That's one pod for each family. A family plants a whole row."
- f × 10 × p → "That's a whole cluster in every hole. One pod in a hole grows one tree." (the misreading of "a row" as a row of clusters)
- 10 → "That's one family's row. Ondervale has more families than one."
- other → "That's not the whole order. Count the families on the message again, and one row for each."
**Read two ways?** The answers f, 10, f + 10, 10 × f and f × 10 × p are all different for every child's numbers (the check tests this).
**Second miss, or "Show me" (together, smaller, different):** Fenn's sproddle stalls. "Three stalls, ten hay bundles each. One stall: ten. I'll do two with you: ten and ten more is…?" (twenty). "Now you finish three." (thirty). Then back to the message.

### N2. Fill a crate (PM02 → PM04; 3.OA.1, 3.OA.3, 3.OA.6)
**Story reason:** a crate travels full or not at all: a half-empty crate lets pods knock and crack (the bin at the sorting table shows what happens). The pickers are sick. The child picks.
**What the child does:** looks at a crate (R rows of 5 cells), looks at a cluster (p pods), decides how many clusters to pick, picks them with the rake into the basket, and pours them into the crate at the barn.
**Answer:** C ÷ p clusters.
**After a miss, the crate shows it:** too few → the game leaves cells empty: "Your *n* clusters filled *n×p* cells. *C − n×p* are still empty." Too many → pods roll off the full crate: "The crate is full and *n×p − C* pods are left over. They'll crack if they stay loose." The extra pods go back in the basket, never lost.
**Second miss, or "Show me":** a moss-hopper's nest box in the barn wall, 2 rows of 3 hollows, eggs laid in pairs. "One pair fills two hollows. Two pairs fill four. You finish the box: how many pairs?" (three). Then back to the crate.

### N3. How many crates (PM04; 3.OA.4, 3.OA.6)
**Story reason:** Tamsin will not nail the lids until she knows how many crates to make ready.
**What the child does:** knows the order T and one crate's size C, and sets how many crates on Tamsin's ledger board.
**Answer:** T ÷ C.
**After a miss:** the ledger shows crates × C. Too few: "*n* crates hold *n×C* pods. Ondervale asked for *T*." Too many: "*n* crates hold *n×C*. That's *n×C − T* pods more than the order, and pods are short this year."
**Second miss, or "Show me":** husk bricks. "Twelve bricks, four to a stack. One stack: four. Two stacks: eight. You finish." (three stacks).

### N4. Split for the moss (PM04, the weighing hook; 3.OA.2, 3.OA.8)
**Story reason:** a full crate on the springmoss tears straight through it (seen at the end of slice 1). Loads must be split into bundle sacks, each light enough for the hook's red mark.
**What the child does:** fills one sack and hangs it on the hook, trying sizes until the pointer stops at the mark (this finds k by the hook, not by a told number). Then works out how many sacks come from one crate, and how many from all the crates.
**Answers:** C ÷ k sacks from a crate; S = (T ÷ C) × (C ÷ k) = T ÷ k sacks in all.
**After a miss:** a sack too heavy drops the pointer past the mark: "Too heavy: that sack would tear the moss." For the totals, the ledger shows what the child's number makes.
**Second miss, or "Show me":** six bread loaves cut in halves (another quantity, smaller numbers, done together).

### N5. The way across (PM05; 3.OA.2, 3.OA.6)
**Story reason:** three ways, each with its own danger (B2). The child chooses: this is a decision, not a sum.
- Straight across (PM07): walkers in a line with gaps; each carries at most 5 sacks.
- Rib Path (PM08) with sproddles: a ring has six notches, one sack on each; the child mends a harness with the six-notch ring first.
- Reed Cut (PM09): small boats; each takes at most 8 sacks.
**What the child does:** shares the S sacks equally on the d carriers that route has.
**Answer:** S ÷ d each.
**After a miss:** the uneven load shows: a walker sinks into the moss, a sproddle's ring has an empty notch or a sack with no notch, a boat tips. Then: "*n* each on *d* is *n×d*. You have *S* sacks."
**Second miss, or "Show me":** twelve harness straps on three pegs, one round at a time.

## Order and levels

| Job | Level | Standards |
|---|---|---|
| N1 | First | 3.OA.1, 3.NBT.3 |
| N2 | First | 3.OA.1, 3.OA.3, 3.OA.6 |
| N3 | Middle | 3.OA.4, 3.OA.6 |
| N4 | Middle-high | 3.OA.2, 3.OA.8 |
| N5 | Middle | 3.OA.2, 3.OA.6 |

**Not here:** 3.OA.5 (properties) is not taught as a job. It shows when a child turns a crate round: 3 rows of 5 or 5 rows of 3 hold the same. Tamsin says it once, in her own way: "Turn it round, still the same crate." [Proposal]
