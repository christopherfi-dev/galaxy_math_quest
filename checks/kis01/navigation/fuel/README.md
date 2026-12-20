# Can I reach the pump?

**Navigation Bay · 20 December 2026 · trial at `bf4c75e`**

[Practice game](../../archive/2026-12-20-fuel/Fuel.html) · [Walk the station](../../archive/2026-12-20-fuel/KIS-Fuel.html) · [Rebuild and run the checks](../../connected/README.md#rebuild-the-local-walk) · [Original KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Tally Station](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

In Navigation Bay, look between the back doors and the trolley. Tap the gauge. The pilot stops far enough back to see it. One light comes on for each route the child tests and marks. After five, there is still a decision to make.

[<img src="../../archive/2026-12-20-fuel/evidence/fuel-1024/1024-gauge.jpg" width="360" alt="The gauge to the right of the doors">](../../archive/2026-12-20-fuel/evidence/fuel-1024/1024-gauge.jpg)
[<img src="../../archive/2026-12-20-fuel/evidence/fuel-1024/1024-gauge-full.jpg" width="360" alt="The pilot below the gauge with its five lights on">](../../archive/2026-12-20-fuel/evidence/fuel-1024/1024-gauge-full.jpg)

## What the two older games showed

We opened the two activities directly in the release at `048902c`. [Tally](../../archive/2026-12-20-fuel/before/tally-fill.jpg) checked the pilot’s reading of 50 litres before asking about the refill. In KIS 07 the [pump](../../archive/2026-12-20-fuel/before/kis-pump.jpg) told the pilot which operation to use. Worse, **both endings warned the pilot to avoid the route**, even after a landing with 16 units. Leaving after typing 23 also cleared the entry. See the [original record](../../archive/2026-12-20-fuel/before/compare.log) and [comparison script](../../flight-checks/fuel_reference.py).

[<img src="../../archive/2026-12-20-fuel/before/kis-land.jpg" width="360" alt="Original KIS 07 warning after a successful landing">](../../archive/2026-12-20-fuel/before/kis-land.jpg)
[<img src="../../archive/2026-12-20-fuel/before/kis-short.jpg" width="360" alt="Same warning on a flight that could not reach the pump">](../../archive/2026-12-20-fuel/before/kis-short.jpg)

## What the child decides

Each route starts at KIS with 100 units. The pilot can try the routes in any order and switch midway. Each leg starts with **Can you reach the next stop?** The child compares the two gauges. A Yes that works moves the ship and the child calculates what remains. After a correct No, the child works out the gap once. The ship stays where it stopped. The pump only supplies fuel after the pilot reaches it and accounts for the flight.

The screen shows the location and amount. The child chooses **Possible** or **Warning**. When all five are marked, compare the two landings. Refills vary. Flying with the lowest total cost can leave less fuel in the tank.

[<img src="../../archive/2026-12-20-fuel/evidence/bench/390-unreachable.jpg" width="205" alt="The tank shows 57 and the next flight needs 60">](../../archive/2026-12-20-fuel/evidence/bench/390-unreachable.jpg)
[<img src="../../archive/2026-12-20-fuel/evidence/bench/390-zero.jpg" width="205" alt="The pilot reached the pump with zero fuel">](../../archive/2026-12-20-fuel/evidence/bench/390-zero.jpg)
[<img src="../../archive/2026-12-20-fuel/evidence/bench/390-best.jpg" width="205" alt="Two possible routes with 10 and 14 left">](../../archive/2026-12-20-fuel/evidence/bench/390-best.jpg)

### Three moments to watch on the first practice map

| Try | Ask the child | Teacher’s check |
|---|---|---|
| Jade | Can the pump help you here? | After using 43, the ship has 57. It needs 60 to get there. The refill is out of reach. |
| Amber | You have 52. The pump is 52 away. Where will you stop? | Landing with zero works. The pump gives 43. The last flight uses 29 and leaves 14. |
| Coral and Amber | Both ships made it. Which fuel tank would you want for the next flight? | Coral uses 126 units across three flights and lands with 10. Amber uses 129 and lands with 14 because it got more fuel. |

The first practice map is fixed for comparison. **New map** deals fresh numbers. The station uses the five-route generator from KIS 07 from the start. No minimum reserve. This rehearsal does not move the actual ship, earn a card, qualify the pilot or load the trolley. Progress stays in the browser. The two games use separate saves.

## Evidence and limits

- [Four model tests](../../archive/2026-12-20-fuel/evidence/model.log) include 10,000 charts, a missed pump, two failed final legs, two different landing amounts, interrupted routes and invalid saves. [Shared mechanics](../../archive/2026-12-20-fuel/evidence/world.log) passed 28 checks.
- [Practice](../../archive/2026-12-20-fuel/evidence/bench/check.log) and station touch journeys at [390 × 844](../../archive/2026-12-20-fuel/evidence/fuel-390/), [768 × 1024](../../archive/2026-12-20-fuel/evidence/fuel-768/) and [1024 × 768](../../archive/2026-12-20-fuel/evidence/fuel-1024/) finished all five routes. In the station the child can leave for the Dock, reload, recover 23, correct it, choose the smaller landing first and return to the completed plan. [Cargo and Power](../../archive/2026-12-20-fuel/evidence/circuit-768/test.log) and [Star Map](../../archive/2026-12-20-fuel/evidence/stars-direct-1024/test.log) also passed.
- The owner liked the new appearance. These are scripted Chromium runs and a visual review. We still need a first player, a real iPad and a pupil’s explanation. Watch whether the child notices the gauge, understands **Possible** and **Warning**, and can explain the larger balance without guessing. Watch fatigue across five routes. Keep KIS-01–03 open.
