#!/usr/bin/env python3
"""Build the GMQ tracker: one row for every quest, task, challenge and practice.

Writes:
  proposals/GMQ_Tracker_v1_2026-11-29.csv   (open in Google Sheets: sort and filter)
  proposals/GMQ_Tracker_v1_2026-11-29.md    (the same rows, as tables by place)

Run:  python3 checks/standards_tracker_build.py      (standard library only)
Then: python3 checks/standards_tracker_check.py      (every row against the game)

Where the rows come from: the game file itself (version 108, the class link), read on
29 November 2026; brought to version 110 the same day (110 changed two labels only), to version 112 on 30 November, to version 118 on 1 December, to version 120.1 later that day, and to version 123.2 on 2 December (no maths changed), plus the Algora test page and the design notes for planned work.
The AERO codes are this thread's matching [Proposal]. Where the game's own log label
names other codes, the note column says so.
"""
import csv, os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
GAME = "prototypes/kis_station_sketch.html"
ALG = "docs/bigworld/index.html"
OUT_CSV = os.path.join(ROOT, "proposals", "GMQ_Tracker_v1_2026-11-29.csv")
OUT_MD = os.path.join(ROOT, "proposals", "GMQ_Tracker_v1_2026-11-29.md")

COLS = ["id", "place", "galaxy", "name", "what the child does", "the maths",
        "AERO Grade 3", "below or above Grade 3", "depth (DOK)", "status",
        "own numbers for each child", "checked by", "needs first", "earns",
        "note", "school Grade 2 code (2020)", "code anchor", "file"]
ROWS = []


def r(id, place, galaxy, name, does, maths, g3, other, dok, status, own, test, needs, earns,
      anchor, note="", file=GAME):
    ROWS.append(dict(zip(COLS, [id, place, galaxy, name, does, maths, g3, other, dok, status,
                                own, test, needs, earns, note, "", anchor, file])))


L = "live v123.2"
# ---------------------------------------------------------------- the station
P = "KIS Station"
r("ST-1", P + " · Engine Bay", "Station", "Alien Artifacts (Engine Core)",
  "Walks the bay counting gems of four kinds; types four counts.",
  "Count to 7 (four counts, each 2 to 7).", "", "K.CC.5 (below)", 1, L, "yes", "station_playthrough_test.js",
  "none", "card", "startCore", "Game label: 'Count'. Well below Grade 3.")
r("ST-2", P + " · Engine Bay", "Station", "Alien Species (Engine Core)",
  "Counts four kinds of alien, builds a bar graph by tapping, says which is most and how many more.",
  "Bar graph, one square = 1 (top 8); most; how many more.", "3.MD.3 (part)", "2.MD.10 (below)", 2, L, "yes",
  "station_playthrough_test.js", "none", "card", "startSpecies",
  "Its graph goes up in ones (2.MD.10). The game's label said 3.MD.3 until version 110; now it says 2.MD.10, leading to 3.MD.3 (Marc's decision 1).")
r("ST-3", P + " · Engine Bay", "Station", "Star Map (Engine Core, real-life)",
  "Paints 24 stars; a path of 10 to 14 stars is drawn; adds their radiation.",
  "Add 10 to 14 numbers from 1, 5, 10, 25 (totals up to about 350).", "3.NBT.2, 3.OA.8", "2.NBT.6 (below, part)", 2, L,
  "yes", "station_online_test.js", "none", "card", "olStarSum")
r("ST-4", P + " · Navigation Bay", "Station", "Fuel Calculation (Navigation)",
  "Writes the fuel left after each leg of two routes; picks the route that lands with at least 10.",
  "Subtract and add 2-digit numbers in a chain; compare.", "3.OA.8, 3.NBT.2", "2.NBT.5 (below, part)", 2, L, "yes",
  "fuel_route_check.js (10,000 cadets)", "none", "card", "fuelPlan")
r("ST-5", P + " · Navigation Bay", "Station", "Coordinate Plotting (Navigation)",
  "Follows 4 to 5 days of moves; marks the chart and writes (x, y) each day.",
  "Points on a 0 to 10 grid; add and take away along and up.", "", "5.G.1, 5.G.2 (above)", 2, L, "yes",
  "coordinate_route_check.js (10,000 cadets)", "none", "card", "hopRoute", "Grade 5 in AERO. Marc's own 2023 task.")
r("ST-6", P + " · Navigation Bay", "Station", "Cargo Load (Navigation)",
  "Loads exactly 7 of 11 crates; types their sum, which must be 30.",
  "Add seven 1-digit numbers to make 30.", "3.OA.8 (part)", "2.OA.2, 2.NBT.6 (below)", 2, L, "no (fixed crates)",
  "cargo_load_check.py; station_playthrough_test.js", "none", "card; opens the Power Bay door", "startCargo")
r("ST-7", P + " · Shield Bay", "Station", "Asteroid Field (Shield)",
  "Types how many rocks are in a picture of rows; four right to pass.",
  "Rows × rocks per row (2–5 rows of 2–10); products 4 to 50.", "3.OA.1, 3.OA.7", "2.OA.4 (below, small arrays)", 1, L,
  "yes", "station_playthrough_test.js", "walking into the Shield Bay starts it", "card", "nextRocks")
r("ST-8", P + " · Shield Bay", "Station", "Energy Grid (Shield)",
  "Three linked questions on an array picture.",
  "Groups × each; share a total over fewer groups; how many more.", "3.OA.1, 3.OA.2, 3.OA.6", "", 2, L, "yes",
  "energy_grid_check.py", "none", "card", "startGrid")
r("ST-9", P + " · Shield Bay", "Station", "Shield Calibration (Shield, real-life)",
  "Finds the weak side, deals tokens onto 5 sections until equal, types the number on each.",
  "Share 30 to 50 by 5.", "3.OA.2", "", 1, L, "yes (saved)", "station_online_test.js", "none", "card", "olCalib")
r("ST-10", P + " · Weapons Bay", "Station", "Weapons Coding (Weapons)",
  "Taps every odd number on a 6 × 6 screen; a V appears.",
  "Odd or even by the last digit, numbers 1 to 999.", "3.OA.9 (part)", "2.OA.3 (below, to 20)", 1, L, "yes (saved)",
  "weapons_code_check.js (10,000 cadets)", "none", "card", "wcodeMake",
  "3.OA.9 asks for patterns in tables and why they hold. Spotting odd numbers is the start of it.")
r("ST-11", P + " · Weapons Bay", "Station", "Ammo Count (Weapons)",
  "Adds one spare to racks so every rack is even.", "Odd and even, counts 3 to 9.", "", "2.OA.3 (below)", 1, L,
  "yes", "station_playthrough_test.js", "none", "card", "startRacks")
r("ST-12", P + " · Weapons Bay", "Station", "Target Practice (Weapons, real-life)",
  "Throws at a 1 to 9 grid, keeps a running total on paper, stops on an even total from 32 to 40.",
  "Running sum of 1-digit numbers; even; a range.", "3.OA.9 (part)", "2.OA.3, 2.NBT.5 (below)", 2, L, "yes",
  "station_online_test.js", "none", "card", "olTarget", "The totals stay under 41. The game's label said 3.NBT.2 until version 110; now 2.NBT.5 (Marc's decision 1).")
r("ST-13", P + " · Power Bay", "Station", "Circuit Connection (Power)",
  "Picks the three wires that match a 3-digit number (4 hundreds, 7 tens…); two boards.",
  "Place value of a 3-digit number.", "", "2.NBT.1 (below)", 1, L, "yes", "station_playthrough_test.js",
  "Cargo Load (the door)", "card", "nextBoard")
r("ST-14", P + " · Power Bay", "Station", "Power Allocation (Power, real-life)",
  "Fills a 4 × 4 table: how many 1000s, 100s, 10s and 1s go to each system.",
  "Build 1,237 / 1,193 / 1,097 / 933 from fixed blocks; break a thousand into hundreds.", "",
  "2.NBT.1, 4.NBT.2 (above: past 1,000)", 3, L, "no (fixed)", "power_allocation_check.py; station_online_test.js",
  "Cargo Load (the door)", "card", "olAlloc", "Game label: 'AERO 3.NBT' (no number).")
r("ST-15", P + " · Power Bay", "Station", "Emergency Power (Power)",
  "Reads blocks, then moves blocks to make an exact amount, breaking a ten, then a hundred.",
  "Read 3-digit numbers from blocks; regroup tens and hundreds.", "3.NBT.2 (part)", "2.NBT.1, 2.NBT.7 (below)", 2, L,
  "yes (saved)", "emergency_power_check.js (10,000 cadets)", "Cargo Load (the door)", "card", "empRound1",
  "Game label: 'AERO 3.NBT' (no number).")
r("ST-S1", P + " · Dock", "Station", "The locker (a secret)",
  "Counts stacked crates to find the code.", "Rows × columns, 6 to 16.", "3.OA.1", "2.OA.4 (below)", 1, L, "yes",
  "station_playthrough_test.js", "none", "a magnet", "startLocker",
  "The only secret of 24 that holds maths (17 more on the station, 6 on Voltara, none with sums).")
r("ST-B", P + " · Launch Bay", "Station", "Card battle (training screen)",
  "Plays battles with own cards against the computer.",
  "Cards show sums (AP + 10, ×2, round up); the child types nothing; the game works out every number.", "",
  "none asked", "—", L, "—", "battle_wired_test.js; battle_engine_test.js",
  "none for the practice deck (version 112); the 15 station tasks for own cards", "nothing (battles are earned by finishing quests)",
  "batTap", "No maths is asked or checked. Version 112: the practice deck from the start, live battles with classmates on the server, battles earned by quests. Out of scope: the battle rules are Marc's.")

# ---------------------------------------------------------------- the belt
BE = [(1, "Add within 10", "1.OA.6 (below)"), (2, "Add within 20 (always crosses 10)", "1.OA.6, 2.OA.2 (below)"),
      (3, "Add 2-digit numbers, no regrouping (to 99)", "2.NBT.5 (below)"),
      (4, "Add 2-digit numbers, with regrouping (to 99)", "2.NBT.5 (below)"),
      (5, "Take away within 20", "2.OA.2 (below)"), (6, "Take away 2-digit, no regrouping", "2.NBT.5 (below)"),
      (7, "Take away 2-digit, with regrouping", "2.NBT.5 (below)"), (8, "Times 2, 5 and 10", ""),
      (9, "Divide by 2, 5 and 10", ""), (10, "Times 3 and 4", ""), (11, "Divide by 3 and 4", ""),
      (12, "Times 6, 7, 8 and 9", ""), (13, "Divide by 6, 7, 8 and 9", ""), (14, "All four, mixed", "2.NBT.5 (below, part)")]
for lv, nm, below in BE:
    g3 = "3.OA.7" if lv >= 8 else ""
    r(f"BELT-{lv}", "Asteroid belt (every flight to a galaxy)", "Space", f"Belt level {lv}: {nm}",
      "10 quick questions in 2 minutes; fail and the ship turns back.", nm + ".", g3, below, 1, L,
      "yes (new set each run)", "belt_check.js; belt_test.js",
      "level 1 at first; 2 passes move up, 2 fails move down" if lv > 1 else "none",
      "¼ credit each pass; first pass a card" + (" (epic)" if lv in (4, 7, 13) else " (rare)"), "BELT_LV",
      "Flights to Galaxy Numerix (Voltara, the 20 small worlds) stop at level 2." if lv > 2 else "")

# ---------------------------------------------------------------- quick practice
r("QP-1", "Planet Chronosia (walking)", "Metrica", "Time wisps",
  "Walks into a wisp; three quick questions; one slip allowed.",
  "Three of: add (belt level 1–4); a time 5–30 minutes later; minutes between two times; read a clock to 5 minutes.",
  "3.MD.1 (part)", "1.OA.6, 2.NBT.5, 2.MD.7 (below)", 1, L, "yes", "time_wisps_test.js (60,000 questions)",
  "on unless the teacher turns them off", "¼ credit; recharges the Stabilizer", "wispQs",
  "All times are in fives, so 'to the nearest minute' (3.MD.1) is never asked here.")
r("QP-2", "Planet Voltara (dark streets)", "Numerix", "Mud rats",
  "A surprise attack in an unlit street; answer fast (60 seconds).", "Add within 10, 20, or 2-digit sums.", "",
  "1.OA.6, 2.OA.2, 2.NBT.5 (below)", 1, L + " (off until the teacher turns it on)", "yes", "mud_rats_test.js",
  "teacher switch 'gmq-rats'", "¼ credit", "startRats")

# ---------------------------------------------------------------- Voltara
V = "Planet Voltara"
r("VO-1", V + " · Sparkling River", "Numerix", "Step 1: Cross the river",
  "After a worked example (230 → 200), taps the nearest hundred for four numbers.",
  "Round 3-digit numbers to the nearest 100; the fourth is always halfway.", "3.NBT.1", "", 1, L,
  "yes (random)", "voltara_quest_test.js; voltara_quest_check.py", "feed the Gumblefish", "card", "startStones")
r("VO-2", V + " · Council Hall", "Numerix", "Step 2: Meet the Energy Council", "Talks to the Council.", "none", "", "",
  "—", L, "—", "voltara_quest_test.js", "Step 1", "crystal key", "startCount", "Story step (anchor is the next step).")
r("VO-3", V + " · Plaza tower", "Numerix", "Step 3: Count the energy in the tower",
  "Bundling demo, then: 150 sparks = ? rods; 85 rods = ? crystals and rods; 16 hundreds + 5 tens = ?",
  "Place value and regrouping; the answer is 1,650.", "3.NBT.2 (part)", "2.NBT.1 (below); past 1,000 (4.NBT.2)", 2, L,
  "no (fixed)", "voltara_quest_test.js", "crystal key", "card", "startCount")
r("VO-4", V + " · three street boards", "Numerix", "Step 4: What each street needs",
  "Adds the list on each street board.", "Add 5 to 8 numbers (20–250 each); totals 750, 880, 590.",
  "3.NBT.2", "", 2, L, "no (fixed)", "voltara_quest_test.js; voltara_quest_check.py", "Step 2", "card (all three)",
  "startSurvey")
r("VO-5", V + " · plan table", "Numerix", "Step 5: Is there enough?",
  "Rounds each street, estimates 2,300 − 1,700, then works out 2,220 − 1,650 = 570 exactly.",
  "Round to 100; estimate; add and subtract across 1,000.", "3.NBT.1, 3.NBT.2, 3.OA.8", "4.NBT.4 (above: past 1,000)",
  2, L, "no (fixed)", "voltara_quest_test.js; voltara_quest_check.py", "Steps 3 and 4", "card", "startShort",
  "3.OA.8 names exactly this: estimate, then check the answer is reasonable.")
r("VO-6", V + " · plan table", "Numerix", "Step 6: The energy plan",
  "Switches on places within the supply, for two goals (happy people; energy saved for tomorrow).",
  "Choose under a budget; sums to 2,000.", "3.OA.8, 3.NBT.2", "4.NBT.4 (above: past 1,000)", 3, L,
  "depends on the child's choices", "voltara_quest_test.js; voltara_shine_test.js", "Step 5", "card (first plan)",
  "startPlan", "The table shows 'used' and 'saved' live, so the game does part of the adding.")
r("VO-7", V + " · Hall tower log", "Numerix", "Step 7: The morning report",
  "Up to four questions on the night: a difference, a sum of many, what is missing, 240 ÷ 8 hours.",
  "Difference; sum of many; subtract; divide a multiple of 10.", "3.NBT.2, 3.OA.8, 3.OA.3",
  "4.NBT.4 (above: often past 1,000)", 2, L, "depends on the plan", "voltara_quest_test.js", "a plan for today",
  "card (first report)", "startLog")
r("VO-8", V + " · Nomad Hollow", "Numerix", "Step 8: The hidden town",
  "Counts tiny houses in 5 rows of 6, then energy per hour at 1 each.", "5 × 6 = 30; then 30 × 1.", "3.OA.1, 3.OA.3",
  "", 1, L, "no (fixed)", "voltara_quest_test.js", "Step 7 (the tunnel)", "card", "startHouses")
r("VO-9", V + " · Council Hall", "Numerix", "Step 9: Tell the Council your choice",
  "Tower − 240; share with the Nomads or not; a reason in 8 or more words.",
  "Subtract (often past 1,000); explain a choice.", "3.NBT.2, 3.OA.8", "4.NBT.4 (above)", 3, L, "depends on play",
  "voltara_quest_test.js", "Step 8", "epic card", "startChoice", "A real-life version with base-ten blocks and a teacher code (?real).")
r("VO-10", V + " · plan table", "Numerix", "Step 10: A day that meets both goals",
  "Keeps planning days until one morning meets both goals.", "Steps 6 and 7 again.", "3.OA.8, 3.NBT.2",
  "4.NBT.4 (above)", 3, L, "depends on play", "voltara_shine_test.js", "Step 9", "card", "logStep")
r("VO-11", V + " · Nomad Hollow furnace", "Numerix", "The glassmaker's scale (lantern glass)",
  "Puts 100 g, 50 g and 10 g weights on a scale to match 4 panes and a lens.",
  "4 × p + L grams (p 30–90 in tens); totals 170 to 560 g.", "3.MD.2, 3.NBT.3, 3.OA.8", "", 2, L,
  "yes (Chronosia seed)", "lantern_chain_test.js", "broken lantern (Chronosia) and soft sand (Xylophora)",
  "card; then the lantern", "startScale", "Grams: Marc said 'Grams is fine' (23 November).")

# ---------------------------------------------------------------- Trade and the small worlds
r("TR-1", "Galactic Trade (the beacon, in space)", "Numerix", "The market: plan a trip",
  "Picks up to 3 of 5 offers to come home with the most gems.",
  "Compare pay (40–399) against fuel; choose.", "3.OA.8, 3.NBT.2", "", 3, L, "yes (seeded)",
  "trade_market_check.js (20,000); trade_market_test.js", "a Voltara plan made", "—", "GMQTrade",
  "The old version-97 season (rounding distances, gems to 7,000) is still in the file but never opens.")
r("TR-2", "Galactic Trade", "Numerix", "The market: fuel",
  "Fuel in gems = 2 × the light-years of the route; gems left.", "× 2 of multiples of 10; subtract within 1,000.",
  "3.NBT.3, 3.NBT.2", "", 2, L, "yes", "trade_market_check.js", "a plan", "—", "GMQTrade")
r("TR-3", "Galactic Trade", "Numerix", "The market: count the gems",
  "Gems left + each pay = the new total.", "Add within 1,000.", "3.NBT.2", "", 1, L, "yes", "trade_market_check.js",
  "a trip flown", "card for buying the supplies; the glow stone", "GMQTrade")
LOCKS = [("A, E, I, M, Q", "Round 11–98 to the nearest 10", "3.NBT.1"),
         ("B, F, J, N, R", "Round 110–980 to the nearest 100", "3.NBT.1"),
         ("C, G, K, O, S", "Add two multiples of 10 (120–450 each)", "3.NBT.2"),
         ("D, H, L, P, T", "Subtract: (400–900) − (110–350), multiples of 10", "3.NBT.2")]
for i, (pl, m, c) in enumerate(LOCKS):
    r(f"SW-{i+1}", f"20 small worlds: planets {pl}", "Numerix", f"Shell box lock ({m.split(' ')[0].lower()})",
      "Talks to the creature, finds the shell box, types one answer.", m + ".", c, "", 1, L, "yes (seeded)",
      "small_worlds_test.js; practice_evidence_test.js", "the planet traded with or scanned", "a star seed and a card",
      "wLockQ", "Adding and taking away use only multiples of 10: no regrouping of ones." if i >= 2 else "")

# ---------------------------------------------------------------- Chronosia
C = "Planet Chronosia"
r("CH-1", C + " · Clock Tower", "Metrica", "Fix the clocks",
  "Fixes impossible digital clocks (3:67 → 4:07) and leaves the true ones.",
  "Minutes past 59 make a new hour.", "3.MD.1", "24-hour time (not in AERO)", 2, L, "no (fixed)",
  "chronosia_test.js; standards_build_stretch_test.js", "none", "card", "startClocks",
  "Three clocks use 24-hour time (14:75, 25:00, 00:90). Since version 111 the screen calls it a stretch, with no grade named (Marc's decision 5).")
r("CH-2", C + " · Quake Station", "Metrica", "The seventh quake",
  "From the log of six quakes, predicts when quake 7 starts and stops.",
  "Two patterns in time (5 minutes longer each time; 30 minutes calm); 5:34 to 6:09.", "3.MD.1, 3.OA.9", "", 3, L,
  "no (fixed)", "chronosia_test.js", "the clocks fixed", "card", "startQLog")
r("CH-3", C + " · Council Hall", "Metrica", "Who goes where?", "Matches four members to missions in the book.",
  "Reading; almost no maths.", "", "none", "—", L, "no", "chronosia_test.js", "none", "card", "startMatch")
r("CH-4", C + " · Council Hall", "Metrica", "The Council timetable",
  "For each member, the mission page they must miss.", "Read a timetable; time between two times across the hour.",
  "3.MD.1", "24-hour time (not in AERO)", 3, L, "no (fixed)", "chronosia_test.js; standards_build_stretch_test.js",
  "Who goes where?", "card", "startDay", "The timetable is printed in 24-hour time, named a stretch on screen since version 111 (Marc's decision 5).")
r("CH-5", C + " · Tortoise Grove", "Metrica", "The sleepy tortoise", "Three naps: start + minutes asleep = wake time.",
  "Add minutes to a time, crossing the hour (fives).", "3.MD.1", "", 2, L, "yes (seeded)", "chronosia_test.js",
  "find the grove", "card", "cTort")
r("CH-6", C + " · Cougar Rock", "Metrica", "Wind the Clockwork Cougar",
  "Reads three analogue clocks. Before the third, the Clockmaker works one example on another clock.",
  "Two clocks to 5 minutes; the third to the minute (any minute not on a 5).", "3.MD.1", "2.MD.7 (below, the first two)", 1, L,
  "yes (seeded)", "standards_build_clock_test.js; chronosia_test.js", "none", "card", "cCougEx",
  "Version 111 (Marc's decision 4): the third clock to the minute, with hints by the kind of mistake. It is the only clock face to the minute; the wisps and the portal log stay on 5-minute marks.")
FL = [("burrow", "seeds gone", "Subtract: (300–899) − (100–…)", "3.NBT.2"),
      ("stone", "carved stone", "Next number of a pattern (step 2–10)", "3.OA.9"),
      ("hollow", "hollow tree", "Groups × items (2–9 × 2–9)", "3.OA.7, 3.OA.3"),
      ("nest", "the nest", "Share eggs into pits (to 81 ÷ 9)", "3.OA.2, 3.OA.7"),
      ("arch", "broken arch", "Add two piles (101–498 each)", "3.NBT.2"),
      ("sundial", "sundial", "Minutes the shadow slept (10–55, fives)", "3.MD.1"),
      ("boat", "boat", "Groups × knots (2–9 × 2–9)", "3.OA.7, 3.OA.3"),
      ("tin", "tin box", "Next number of a pattern", "3.OA.9")]
for k, nm, m, c in FL:
    r(f"CH-F-{k}", C + " · finds on the map", "Metrica", f"Number lock: {nm}", "Finds the thing; one typed answer opens it.",
      m + ".", c, "", 1, L, "yes (seeded)", "finds_test.js (35,000 questions)",
      {"boat": "the sundial", "tin": "the boat"}.get(k, "none"),
      {"stone": "card", "hollow": "card", "arch": "card", "tin": "card; the guard key"}.get(k, "—"), "FINDS")
r("CH-7", C + " · Backward Mountain", "Metrica", "Deep problem: the climb",
  "Reads the facts; picks one of three trails; minutes to the top, the top's height then, years younger.",
  "Many steps with a table: you rise, the top sinks, every 10 minutes.", "3.OA.8, 3.OA.9, 3.MD.1",
  "4.OA.5, 5.OA.3 (above: two changing amounts)", 3, L, "yes (seeded)", "finds_test.js", "none", "card", "fClimb")
r("CH-8", C + " · the time portal case", "Metrica", "Clue: the portal log",
  "Reads 'left' and 'came back' clocks for four nights; minutes of the last trip.",
  "Elapsed time between clocks read to 5 minutes.", "3.MD.1", "2.MD.7 (below, part)", 2, L, "yes (seeded)",
  "case_test.js (5,000 cases)", "none", "—", "fClue")
r("CH-9", C + " · the time portal case", "Metrica", "Clue: the chart house",
  "Finds the dial's point on an 8 × 6 grid.", "A point (across, up).", "", "5.G.1 (above)", 1, L, "yes",
  "case_test.js", "none", "—", "fMapSvg")
r("CH-10", C + " · the time portal case", "Metrica", "Clue: the danger meter",
  "Reads a needle on a 0 to 1 line cut into 4, 6 or 8 parts; more than one half is risky.",
  "Fractions on a number line; compare with ½.", "3.NF.2, 3.NF.3", "", 2, L, "yes", "case_test.js", "none", "—",
  "fMeterSvg")
r("CH-11", C + " · the time portal case", "Metrica", "The case board",
  "Fills a ✓/✗ grid, names the traveller, decides what to tell.", "Logic with rules.", "", "none (reasoning)", 3, L,
  "yes", "case_test.js", "none needed", "card", "fBoard")
r("CH-12", C + " · dark cave", "Metrica", "The flooded passage (tide table)",
  "Types a start time so a 15 to 25 minute walk fits a dry gap.", "Read a timetable; fit an interval.", "3.MD.1", "",
  3, L, "yes (seeded)", "lantern_chain_test.js", "the finished lantern", "card", "startTide")
r("CH-13", C + " · cave", "Metrica", "The gear door",
  "Big wheel a × k teeth, small wheel a teeth: how many turns?", "Division as an unknown factor (to 72 ÷ 9).",
  "3.OA.6, 3.OA.4", "", 2, L, "yes (seeded)", "lantern_chain_test.js", "the tide", "epic card", "cGearsN")

# ---------------------------------------------------------------- Brindaro
LG = "Planet Brindaro (was Lengthar)"
r("LE-1", LG + " · Landing Strip", "Metrica", "Worked example: measure a peg", "Watches a peg measured in three steps.",
  "Read a centimetre ruler.", "3.MD.4", "", 1, L, "yes", "lengthar_test.js", "none", "opens the rest", "lExample")
r("LE-2", LG + " · Workshop", "Metrica", "The measuring rod", "Taps ½, ¼, ¾, 2/4 and 4/4 on a 1-metre rod; which is longer, ¼ or ¾?",
  "Fractions on a number line; equal fractions.", "3.NF.2, 3.NF.3", "", 2, L, "yes (order)", "lengthar_test.js",
  "the example", "card", "lRod")
r("LE-3", LG + " · Long Hall", "Metrica", "Unit Alignment", "Slides a ruler to 0; measures 8 things to the nearest half centimetre.",
  "Measure 3 to 12 cm to the nearest ½ cm.", "3.MD.4 (metric)", "", 2, L, "yes (seeded)",
  "lengthar_check.js (20,000); lengthar_test.js", "the example", "card", "lHall",
  "AERO 3.MD.4 says half and quarter inches. Marc: \"We learn the metric system.\" So half centimetres here.")
r("LE-4", LG + " · Unit Alignment Matrix", "Metrica", "The line plot", "Places 8 X's; most common length, or how many are longer.",
  "Make and read a line plot in ½ cm.", "3.MD.4", "", 2, L, "yes", "lengthar_test.js", "the hall", "card", "lPlot")
r("LE-5", LG + " · Guardian's Rift", "Metrica", "The Chaos Guardian", "Measures 3 crystals; is the Guardian's claim true?",
  "Measure and compare with a claim.", "3.MD.4", "", 3, L, "yes", "lengthar_test.js", "the line plot",
  "epic card; measuring tape", "lGuard")

# ---------------------------------------------------------------- Xylophora
X = "Planet Xylophora"
r("XY-1", X + " · survey post", "Metrica", "The giant's skin", "Types how many squares the skin covers.",
  "Area of a shape made of two rectangles (54 to 95 squares).", "3.MD.7", "", 2, L, "yes (seeded)",
  "xylophora_quest_check.py (20,000); xylophora_test.js", "has seen the skin", "card", "xPost")
r("XY-2", X + " · building ground", "Metrica", "Floors: Home, Hospital, Food Store",
  "Marks each floor by two corners: a given area; the shortest wall for an area; the biggest floor for a wall.",
  "Area; same area, different perimeter; same perimeter, different area.", "3.MD.7, 3.MD.8", "", 3, L, "yes",
  "xylophora_quest_check.py; xylophora_test.js", "the skin", "(with XY-4)", "xMarkTap",
  "3.MD.8 names this exactly: rectangles with the same perimeter and different areas, or the reverse.")
r("XY-3", X + " · Sun Ledge", "Metrica", "Solar Factory on the narrow ledge", "Marks a floor of 15, 18, 21 or 24 squares on a ledge 3 wide.",
  "3 × ? = f: the unknown factor.", "3.OA.4, 3.MD.7", "", 2, L, "yes", "xylophora_quest_check.py", "the skin",
  "(with XY-4)", "xFactWall")
r("XY-4", X + " · building ground", "Metrica", "Walls", "For each floor, how many skin pieces the wall needs. Too few leaves a gap.",
  "Perimeter of the child's own rectangle.", "3.MD.8", "", 2, L, "yes", "xylophora_test.js", "that floor",
  "card (all four)", "xWalls")
r("XY-5", X + " · Leafgrove and roofs", "Metrica", "Roofs with leaves", "Finds the trees; lays one 2 × 2 leaf per cell, six in the arms.",
  "Cover a rectangle with equal tiles.", "3.MD.5, 3.MD.6", "", 2, L, "yes", "xylophora_test.js",
  "floors and walls", "card", "xLayAt")
r("XY-6", X + " · camp", "Metrica", "More Homes", "X pieces of skin; each Home's wall takes P. How many more Homes?",
  "Divide within 100, no remainder.", "3.OA.2, 3.OA.3, 3.OA.7", "", 2, L, "yes", "xylophora_quest_check.py",
  "the roofs", "card", "xHomes")
r("XY-7", X + " · colony map", "Metrica", "The map key", "Gives each kind of building a roof colour.", "none (a map with a key)",
  "", "none", "—", L, "no", "xylophora_test.js", "More Homes", "epic card", "xKey")
r("XY-8", X + " · Modular Meadows", "Metrica", "The herder's field", "Four herds, equal parts: how many squares is one part?",
  "Area ÷ 4; one quarter.", "3.G.2, 3.NF.1", "", 2, L, "yes", "xylophora_test.js", "none", "card", "xShare")
r("XY-9", X + " · building ground", "Metrica", "Stone paths (side job)",
  "Lays paths joining three buildings; grass costs 3 stones, mud 5; types the total.",
  "Equal groups and a total, under a limit.", "3.OA.3, 3.OA.8", "", 3, L, "yes", "stone_paths_check.js (3,000)",
  "the map key", "card", "startPaths")
r("XY-10", X + " · the giant's skin", "Metrica", "The cutters' strips (optional)",
  "After a finished example (3 × 6 = 3 × 2 + 3 × 4), the skin is cut into two strips, a by b1 and a by b2. How many squares in the whole?",
  "Split a rectangle to multiply: a × b = a × b1 + a × b2.", "3.OA.5, 3.MD.7", "", 2, L, "yes (seeded)",
  "standards_build_split_test.js (20,000 seeds)", "the skin", "nothing (optional, no card)", "xSplitN",
  "Version 111 (Marc's decision 3). 3.MD.7c exactly. The floors do not wait for it, so a child can miss it.")
r("XY-11", X + " · Modular Meadows", "Metrica", "Naming the herder's shapes",
  "Names the shapes the herder folds for its young: first triangles, squares, rectangles, circles; then pentagons, hexagons, octagons, trapezoids, rhombuses. Three right in a row; taught after two slips.",
  "Name 2-D shapes by their sides.", "3.G.1 (part)", "2.G.1 (below)", 1, L, "yes (random)", "standards_build_shapes_test.js",
  "the herder's field", "a skill star", "XSHAPES",
  "Version 111 (Marc's decisions 2 and 8): the first two skills of the bank asked of a child. Naming only; the offcuts (XY-12) do the kinds.")
r("XY-12", X + " · the camp", "Metrica", "Sorting the offcuts",
  "Sorts ten offcuts with a set square and a string: four square corners (windows), four equal sides (the sign), both where the rope rings cross, other four-sided pieces in the box, the rest on the scrap pile. Then cuts a four-sided patch that is in neither ring.",
  "Kinds of quadrilaterals: rectangles, rhombuses, squares as both; and one that is none of them.", "3.G.1", "", 3, L,
  "yes (seeded)", "xylophora_shapes_test.js (20,000 seeds)", "the floors", "card", "xShapesN",
  "Version 112 (Marc's decision 2a). All of 3.G.1, including drawing an example that is in no group. A wrong sort is told by a count, never by which piece.")

# ---------------------------------------------------------------- Stardust
# Stardust on Tally Station, versions 119 and 120: added after the first rows (see below)
# ---------------------------------------------------------------- Stardust on Tally Station (versions 113 to 118)
T, TS_ = "Operation Stardust on Tally Station", "tally_jobs_check.py (20,000 seeds); tally_jobs_test.js"
for ch, nm, m in [(1, "Chapter 1: tally marks", "Read and make tally marks in fives."),
                  (2, "Chapter 2: picture graphs with a key", "Read a picture graph where one picture stands for several."),
                  (3, "Chapter 3: bar graphs with a scale", "Read a bar graph with a scale."),
                  (4, "Chapter 4: how many more, in two steps", "How many more from a scaled bar graph, in two steps (water used in each room).")]:
    r(f"TA-H{ch}", T + " · the Station Handbook", "Databa", f"Handbook {nm}",
      "A worked page first, about another quantity; then an offered check.", m, "3.MD.3" if ch > 1 else "3.MD.3 (part)",
      "2.MD.10 (below)" if ch == 1 else "", 1, L, "yes", "tally_jobs_test.js", "the welcome crate (chapter 4: before the power board)",
      "a stamp and ¼ credit (no card)", "THB", "Versions 114 and 115.")
r("TA-2", T + " · Docking Bay", "Databa", "J2: The visitors' book",
  "Tallies the ships that visited each month, makes a picture graph with a key of 2, finds the month the visits stopped.",
  "Tally; a picture graph, one stamp = 2 visits (2 to 8 a month).", "3.MD.3", "", 2, L, "yes (seeded)", TS_,
  "the story's first screens", "— (opens the warmth chart)", "tjJ2Win", "Version 114. The game's first picture graph with a key.")
r("TA-3", T + " · Hangar", "Databa", "J3: The shuttle's log",
  "Reads two bar graphs together, fuel and distance by day, to find the day the shuttle was pulled off course.",
  "Read and compare two scaled graphs (fuel 0 to 60, distance 20 to 180, steps of 10).", "3.MD.3", "", 3, L, "yes (seeded)",
  TS_, "none (any time)", "card", "tjJ3Win", "Version 114. Exactly one other day burned as much fuel, so one graph alone cannot answer.")
r("TA-4", T + " · Control Room and five rooms", "Databa", "J4: The warmth chart, then the power",
  "Reads each room's thermometer against its sign, sets the chart by taps, finds the stuck heater and by how much; then the Power Room lever.",
  "Read a scale; draw and read a scaled bar graph; outside a range, by how much.", "3.MD.3", "2.MD.6 (below: the thermometers)", 2, L,
  "yes (seeded)", "stardust_quest_check.py; tally_jobs_test.js", "J2", "card; the power comes back, the sealed doors open", "tjWarmOf",
  "Version 114. The six-room ship's warmth rule. After 3 wrong tries Mission Control offers help through a fine room.")
r("TA-5", T + " · Power Room", "Databa", "J5: The power board",
  "After chapter 4: turns the two biggest rooms down to the safe line until the launch has enough, then says how much was freed.",
  "Five rooms, 40 to 100 in tens; a safe line at 30; how many more, in two steps.", "3.MD.3, 3.OA.8, 3.NBT.2", "", 3, L,
  "yes (seeded)", TS_, "the power back; Handbook chapter 4", "— (no card: a small job)", "tjJ5Win", "Version 115.")
r("TA-6", T + " · Listening Room", "Databa", "J6: The star count",
  "Tallies the dish's coloured signals live as they come, then makes a picture graph, one dot = 2.",
  "A live tally (4 colours, 2 to 10 each, 16 to 28 in all); a picture graph with a key of 2.", "3.MD.3", "", 2, L,
  "yes (seeded)", TS_, "the power back", "— (no card)", "tjJ6Win", "Version 115. If the tally is off, Mission Control's rough count names a colour.")
r("TA-7", T + " · Food Storage", "Databa", "J7: Sorting the sealed stores",
  "After the Chief's own sort of the medicine shelf: sorts 8 food packs by food group, then by how long they last.",
  "Sort the same things two ways; read a 'good until' month.", "", "K.MD.3 (below: sorting)", 2, L, "yes (seeded)", TS_,
  "the Chief freed", "— (no card)", "tjJ7Win", "Version 116. No Grade 3 standard; it prepares J9.")
r("TA-8", T + " · Galley", "Databa", "J8: What the crew ate",
  "After the Galley's drinks chart: which food on both charts fell the most, and by how much.",
  "How many fewer, across two scaled graphs (steps of 50; a fall of 150 to 300).", "3.MD.3", "", 2, L, "yes (seeded)",
  "stardust_quest_check.py; tally_jobs_test.js", "the Chief freed", "— (no card; a welcome crate)", "tjJ8Win", "Version 116.")
r("TA-9", T + " · Food Storage", "Databa", "J9: Packing the food (two crates)",
  "After the Chief's battery plan: reads her health list (cartons per person per month), reads the labels, tallies by food group, checks; then the trip plays out month by month.",
  "Per group: cartons a month × 5 people × 3 months (1 or 2 → 15 or 30); read labels; tally; check against the list.",
  "3.OA.3, 3.OA.8, 3.MD.3", "", 3, L, "yes (seeded)", "tally_jobs_check.py; tally_jobs_test.js; tally_wrong_test.js",
  "J7", "card", "tjJ9Win",
  "Versions 117, 117.1 and 118. Marc, in class: \"We've had to pack like 10 times because there's no actual guidance.\" From the second failed trip the Chief says how to start, one food group at a time. 118: bigger coloured group tags and date stamps.")
r("TA-12", T + " · Hangar and Fuel Store", "Databa", "J12: The tanks",
  "After the glass test tank: reads each gauge (cut into equal parts), writes notes, then pumps the litres that fill each tank exactly.",
  "Fractions on a line; then the litres missing: (b − k)/b of 200, 50 or 20 L.", "3.NF.1, 3.NF.2, 3.MD.2",
  "4.NF.4 (above: a fraction of an amount)", 2, L, "yes (seeded)", "stardust_quest_check.py; tally_jobs_test.js",
  "J7 (Mission Control asks)", "card", "tj12Gauge", "Version 117. The six-room ship's tank rule. Can be done with Grade 3 tools: 200 ÷ 5, then × 3.")
r("TA-14", T + " · Greenhouse and Water Room", "Databa", "J14: The plants (side job)",
  "Beds × litres each; the can holds C litres. How many full cans?", "Two steps: × then ÷ (product to 48).",
  "3.MD.2, 3.OA.8", "", 2, L, "yes (seeded)", "stardust_quest_check.py; tally_jobs_test.js", "none", "— (no card)", "tjJ14Win",
  "Version 116. The six-room ship's numbers.")

r("TA-H5", T + " · the Station Handbook", "Databa", "Handbook Chapter 5: reading a line graph",
  "A worked page (the Galley oven's heat, hour by hour), then its own check.", "Read a line graph (a stretch).", "",
  "line graphs: above Grade 3", 1, L, "yes", "tally_jobs_test.js", "the food packed (J9)", "a stamp (no card)", "Chapter 5. Reading a line graph",
  "Version 119. Before J10.")
r("TA-10", T + " · Greenhouse", "Databa", "J10: The grow-light",
  "Reads the light's line graph over a day: when it went on and off, and how many hours, across noon; sets the seed tray's timer.",
  "Read a line graph; hours from morning to evening (on 5 to 8 am, off 5 to 9 pm: 9 to 16 hours).", "3.MD.1", "line graphs: above Grade 3",
  2, L, "yes (seeded)", "tally_jobs_check.py; tally_jobs_test.js", "Handbook chapter 5", "— (no card)", "tjJ10Win", "Version 119. Not needed for launch.")
r("TA-11", T + " · Greenhouse", "Databa", "J11: The seedlings",
  "After the bean-pod line plot: measures each seedling to the half centimetre, makes a line plot, says how many are at least T.",
  "Measure 4 to 9½ cm to the nearest ½ cm; a line plot; 'at least' (3 to 6, one exactly T).", "3.MD.4", "", 3, L, "yes (seeded)",
  "tally_jobs_check.py; tally_jobs_test.js", "the food packed (J9)", "— (no card)", "tjJ11Win",
  "Version 119. A second place for 3.MD.4 besides Brindaro. 'At least' can be read two ways by a child; the game counts one exactly T.")
r("TA-13", T + " · Listening Room", "Databa", "J13: The map in the beeps",
  "After the old printout: finds the pattern in the dots and plots the last two on a grid; it points to Planet Nourish.",
  "A pattern; points on a grid (across, up).", "3.OA.9 (part)", "5.G.1 (above, a stretch)", 2, L, "yes (seeded)",
  "tally_jobs_test.js", "the power back", "card", "tjJ13Win", "Version 120.")
r("TA-15", T + " · Common Room", "Databa", "J15: The crew's scoreboard",
  "Reads the crew's picture graph of their card games (one star = several wins): who won more, and by how many; then the Chief's card game.",
  "A picture graph with a key; how many more.", "3.MD.3", "", 2, L, "yes (seeded)", "tally_jobs_test.js",
  "Handbook chapter 2; the crew's cards at the table", "— (the Chief's game; the first is free)", "tjJ15Win", "Version 120.")
r("TA-R", T + " · Ravi's recorder", "Databa", "Ravi's recording (the birthday hunt's end)",
  "Tallies the bursts of the recorded signal, then draws the bars; the bars draw a stranded ship and a waving figure.",
  "A tally, then a bar graph (8 bars).", "3.MD.3", "", 2, L, "yes (seeded)", "tally_jobs_test.js",
  "the birthday hunt (secrets)", "— (no card; the epic card is Marc's)", "tjRaviStart", "Version 120. The end of a secret trail.")
SD = "Operation Stardust (the six-room mission ship, retired)"
r("SD-1", SD + " · five rooms", "Databa", "Thermometers", "Reads each thermometer; writes it on the clipboard.",
  "Read a scale 0 to 40, a tick every degree.", "", "2.MD.6 (below: a number-line scale)", 1, L, "yes",
  "stardust_test.js", "Mission Control has asked", "(feeds the chart)", "sTherm", "Temperature is not in AERO Grade 3.")
r("SD-2", SD + " · Control Room", "Databa", "The wall chart",
  "After a finished example, draws 5 bars on a scale of 2; finds the room outside its range and by how much.",
  "Draw and read a scaled bar graph; how many more.", "3.MD.3", "", 2, L, "yes",
  "stardust_quest_check.py (20,000); stardust_test.js", "the thermometers", "card", "sChart")
r("SD-3", SD + " · Central Computer", "Databa", "The fuel log", "Two graphs, fuel and distance by month; which month went wrong?",
  "Read and compare two scaled graphs (steps of 50 and 100).", "3.MD.3", "past 1,000 (read only)", 3, L, "yes",
  "stardust_test.js", "Mission Control", "opens the pump", "sFuelLog")
r("SD-4", SD + " · Engine Room", "Databa", "The glass tank (worked example)", "Sees a tank cut into 5 parts, 3 full, needle on 3 of 5.",
  "A fraction as equal parts on a line.", "3.NF.1, 3.NF.2", "", 1, L, "no (always 3/5)", "stardust_test.js", "none", "—",
  "sGlass")
r("SD-5", SD + " · Engine Room", "Databa", "Fuel gauges and the pump",
  "Reads three gauges (EMPTY to FULL in equal parts); pumps the litres that fill each tank exactly.",
  "Fractions on a line; then the litres missing: (b − k)/b of 200, 50 or 20 L.", "3.NF.1, 3.NF.2, 3.MD.2",
  "4.NF.4 (above: a fraction of an amount)", 2, L, "yes", "stardust_quest_check.py; stardust_test.js",
  "the fuel month found", "card (all three)", "sPump",
  "Can be done with Grade 3 tools: 200 ÷ 5, then × 3. Game label: 3.MD.3, 3.NF.2.")
r("SD-6", SD + " · Food Storage", "Databa", "The last-quarter locker",
  "Fills a table of packs so the energy is exactly enough for 4 people for 3 months.",
  "4 × 10 or 20 × 3; sum of packs × energy (5–10) = 120 or 240.", "3.NBT.3, 3.OA.8, 3.OA.7", "", 3, L, "yes",
  "stardust_quest_check.py (13 or more right answers)", "talk to the Supply Chief", "card", "sLocker")
r("SD-7", SD + " · Food Storage", "Databa", "What the crew ate", "Two graphs; which food fell most, and by how much?",
  "How many fewer, across two scaled graphs (steps of 50).", "3.MD.3", "", 2, L, "yes", "stardust_test.js",
  "talk to the Supply Chief", "card", "sEaten")
r("SD-8", SD + " · Greenhouse", "Databa", "Watering the beds", "Beds × litres each; the can holds C litres. How many full cans?",
  "Two steps: × then ÷ (product to 48).", "3.MD.2, 3.OA.8", "", 2, L, "yes", "stardust_quest_check.py", "none",
  "card", "sWater")
r("SD-9", SD + " · Living Quarters", "Databa", "The radio signal (a secret)", "Hears 4 bursts; sends the next number.",
  "Next of an adding pattern (14 to 29).", "3.OA.9", "", 1, L, "yes", "stardust_test.js", "none", "card", "sRadio")
r("SD-10", SD + " · Mission Control", "Databa", "Judge a planet (Project Second Home)",
  "Marks 9 facts against limits; reads a bar graph; rounds a day length.",
  "Compare with ranges; read a graph; round to 10.", "3.MD.3, 3.NBT.1", "", 3, L, "yes",
  "judge_planet_check.js (10,000)", "none", "card (first time)", "startJudge")
r("SD-11", SD + " · Mission Control", "Databa", "Lift-off", "Talks once the four jobs are done.", "none", "", "none",
  "—", L, "—", "stardust_test.js", "chart, fuel, locker, what the crew ate", "epic card", "sMission")

# ---------------------------------------------------------------- Algora (test page)
A, B = "Algora (the big world, Patternox)", "built (test page)"
r("AL-1", A + " · the ship", "Patternox", "First lesson: the practice machine", "Puts in numbers, writes what comes out, makes the label.",
  "Find the rule (+ 2).", "3.OA.9", "", 1, B, "no", "bigworld_play_test.js", "none", "opens the world", "lesson", file=ALG)
r("AL-2", A + " · Mender Meadow", "Patternox", "New plates for the four machines",
  "Tests each machine with pebbles, records what comes out, fits the right plate.",
  "Find a rule: × 2, 3 or 5; + 3 to 9; − 2 to 8; ÷ 2 or 3.", "3.OA.9, 3.OA.7", "4.OA.5 (above, part)", 3, B, "yes",
  "bigworld_numbers_check.js (20,000)", "the lesson", "card; the Engine Core upgraded", "machine", file=ALG)
r("AL-3", A + " · the bridge pan", "Patternox", "Exactly the right pips",
  "Runs pips through the machines, saying the result first, to reach the pan's number in 3 runs.",
  "Plan a chain of × and + or −; nothing past 100.", "3.OA.8, 3.OA.7", "", 3, B, "yes", "bigworld_numbers_check.js",
  "the plates", "card; the bridge comes down", "pan", file=ALG)
r("AL-4", A + " · the rill", "Patternox", "Old stepping stones", "Sets the next number of a pattern, five times.",
  "Adding or taking-away pattern (step 3 to 9).", "3.OA.9", "", 1, B, "yes", "bigworld_numbers_check.js", "none",
  "card", "stones", file=ALG)
r("AL-5", A + " · The Reach harbour", "Patternox", "Load the fleet",
  "For each of three towns, picks a raft kind and a number of rafts; rafts run out; one trap line.",
  "Unknown factor, many times (orders 12 to 81).", "3.OA.4, 3.OA.6, 3.OA.8", "", 3, B, "yes",
  "bigworld_reach_numbers_check.js (20,000)", "three order tags; cross the river", "card; Navigation level 2; a raft",
  "fleet", file=ALG)
r("AL-6", A + " · the well", "Patternox", "The thing in the well",
  "Counts winch turns; the depth; the reed bundles; the reeds.", "per turn × turns; ÷ each; × 10.",
  "3.OA.3, 3.OA.4, 3.NBT.3", "", 2, B, "yes", "bigworld_reach_numbers_check.js", "none", "leads on to the box",
  "well", file=ALG)
r("AL-7", A + " · the well", "Patternox", "The Makers' box", "Drops pebbles in, reads results, sets two wheels.",
  "A two-step rule: × a then + b.", "3.OA.8, 3.OA.9", "4.OA.5, 5.OA.2 (above, part)", 3, B, "yes",
  "bigworld_numbers_check.js", "the rope", "epic card", "box", file=ALG)
r("AL-8", A + " · on the walk", "Patternox", "A loose cog", "Three quick rule questions.", "× 2–5 or + 3–9: the third number.",
  "3.OA.9", "", 1, B, "yes", "bigworld_numbers_check.js", "pops up while walking", "card", "cog", file=ALG)

# ---------------------------------------------------------------- the skills bank (built, not asked)
r("SB", "Skills bank (teacher's view only)", "all", "72 skills from Marc's Math Skills engine",
  "Two of the 72 are asked since version 111: the shape names, by the origami herder on Xylophora (row XY-11). The other 70 are asked of no child.",
  "Counting to coins: see the table at the end of the tracker.", "many (see appendix)", "Grade 2 to 5", 1,
  "built, 2 of 72 asked", "yes", "trainer_paths_test.js; picture_audit.js (10,000 each)", "—", "—", "LADDER")

# ---------------------------------------------------------------- planned
DS = "designed"
STAR = "proposals/GMQ_Stardust_Story_Scope_v1_2026-11-28.md"
J = [("J1", "Station Handbook, chapters 1–5", "Tallies in fives; picture graphs with a key; bar graphs with a scale; two-step more and less; a line graph (stretch)", "3.MD.3", "line graph: 5.G.2 / not in G3 (above)"),
     ("J2", "Visitors' book", "Tally ships by month; picture graph with a key; when did visits stop?", "3.MD.3", ""),
     ("J3", "Shuttle's log", "Two bar graphs together", "3.MD.3", ""),
     ("J5", "Power board", "How many more from a scaled graph, two steps", "3.MD.3, 3.OA.8", ""),
     ("J6", "Star count", "Tally as the dish beeps; picture graph with a key", "3.MD.3", ""),
     ("J7", "Sorting the sealed stores", "Sort the same foods two ways", "", "sorting (K.MD.3, below)"),
     ("J9", "Packing the food, two parts", "Needs per group; tally; check", "3.OA.8, 3.NBT.2", ""),
     ("J10", "Grow-light", "Read a line graph", "", "above Grade 3 (line graphs)"),
     ("J11", "Seedlings", "Measure to ½ cm; line plot; how many are at least …?", "3.MD.4", ""),
     ("J13", "Map in the beeps", "A pattern, then plotting points", "3.OA.9", "5.G.1 (above)"),
     ("J15", "Crew's scoreboard", "Picture graph, one star = several wins; who won more, by how many?", "3.MD.3", "")]
for j, nm, m, c, o in J:
    r(f"SD-{j}", "Stardust plan (Tally Station, 16 rooms)", "Databa", f"{j}: {nm}", "Planned; not built.", m + ".", c, o, 2,
      DS, "planned", "—", "Marc's decisions 22–34", "—", f"| {j} |", "Jobs J4, J8, J12 and J14 are built (SD-2, SD-7, SD-5, SD-8).",
      file=STAR)
ALGW = [("Terrace Hills", "3.OA.5"), ("Pattern Woods", "3.OA.9"), ("Lake of Two Suns", "3.OA.6, 3.OA.7"), ("Canyon", "3.OA.8")]
for nm, c in ALGW:
    r(f"AL-P-{nm.split()[0]}", A + " · " + nm, "Patternox", f"{nm} (a region)", "In the world table; not built.",
      "As the standard says.", c, "", 2, DS, "planned", "—", "—", "—", nm, file=ALG)
r("AL-P-years", A, "Patternox", "Deciding years (tally stick)", "Planned; only its number rule exists.",
  "A pattern of 4 cuts, then the number on a later count day (6, 12, 18, 24 … day 7 = 42).", "3.OA.9, 3.OA.7", "", 2,
  DS, "planned", "bigworld_year_rule_check.js", "—", "—", "deciding years",
  file="proposals/GMQ_Big_World_Maths_Fit_v1_2026-11-23.md")
CS = "proposals/GMQ_Chronosia_Story_v1_2026-11-23.md"
for k, nm, m, c in [("dock", "The dock drum", "Passes at 1:50, 2:35, 3:20: when is the next?", "3.OA.9, 3.MD.1"),
                    ("count", "The count stone", "7, 13, 19, 25, …", "3.OA.9"),
                    ("wall", "Sara's history wall", "9 × 10 + 4; 267 − 171; add five tallies", "3.OA.3, 3.NBT.2")]:
    r(f"CH-P-{k}", C + " (story plan)", "Metrica", nm, "Planned; not built.", m + ".", c, "", 2, DS, "planned", "—", "—",
      "—", nm.split()[-1], file=CS)
Z = "design/GMQ_World_Map_v1_2026-11-16.md"
for k, nm, m, o in [("1", "Task 1: Journey to the Right City", "Map scale: cm on the map × km per cm", "4.MD.2 (above, part)"),
                    ("2", "Task 2: Find the Engine Core!", "Distance on a city map with a scale", "4.MD.2 (above, part)"),
                    ("3", "Task 3: Alien Supply Missions", "A safe path written as coordinate points", "5.G.1, 5.G.2 (above)")]:
    r(f"ZE-{k}", "Planet Zephyron (Galaxy Geometrica)", "Geometrica", nm, "Marc's 2023 paper task; not built in the game.",
      m + ".", "", o, 2, DS + " (Marc's 2023 task)", "—", f"zephyron_t{k}_check.py", "—", "—", "Zephyron", file=Z,
      note="No Grade 3 geometry (3.G.1 shapes) is in Zephyron's three tasks.")


# Marc's school's Grade 2 codes (reference/marc-2020-g2/, 2020-21) [Proposal: the matching].
# Left: a Common Core code below Grade 3. Right: the school's Grade 2 outcome.
SCHOOL_BELOW = {"K.CC.5": "N3", "K.MD.3": "DH3", "1.OA.6": "N4", "2.OA.1": "PF1", "2.OA.2": "N4", "2.OA.3": "PF4",
                "2.OA.4": "N6", "2.NBT.1": "N2, N3", "2.NBT.2": "N1", "2.NBT.3": "N2", "2.NBT.4": "N2",
                "2.NBT.5": "N5", "2.NBT.6": "N5", "2.NBT.7": "N3, N5", "2.NBT.8": "N1", "1.MD.3": "M2", "2.MD.6": "M1",
                "2.MD.7": "M2", "2.MD.8": "M1", "2.MD.10": "DH3", "2.G.1": "SS6", "2.G.3": "—"}
# Grade 3 standards that the school's Grade 2 already names (marked * in the tracker).
SCHOOL_G3 = {"3.MD.1": "M2*", "3.OA.5": "PF1*", "3.OA.1": "N6*", "3.OA.2": "N7*", "3.OA.7": "N1* (×2, 3, 5, 10)",
             "3.NBT.1": "N3* (to the ten)", "3.MD.3": "DH4*", "3.OA.9": "PF1*, PF3*", "5.G.1": "SS7*", "5.G.2": "SS7*"}


def school(x):
    import re as _re
    got, base = [], set()
    for c in _re.findall(r"\b[K1-5]\.[A-Z]+\.\d+", x["below or above Grade 3"] + " " + x["AERO Grade 3"]):
        v = SCHOOL_BELOW.get(c) or SCHOOL_G3.get(c) or ""
        for atom in _re.split(r",\s*(?![^()]*\))", v):
            k = atom.split("*")[0].split(" ")[0].strip()
            if k and k != "—" and k not in base:
                base.add(k)
                got.append(atom.strip())
    return ", ".join(got)


LEAD = {7: "**Advice for the teacher [Source: Marc's decision 6, 29 November]:** do the times tables before Xylophora. Area here is rows × columns (3.MD.7), so a child who cannot multiply yet can only count squares. Good ways in: the station's Asteroid Field and Energy Grid again (a task can be played again), or Chronosia's times locks (the hollow tree, the boat, the nest). Belt practice (type \"practice\" in space) runs only at the child's own level or lower, and climbs one level for two passes, so a child at level 1 needs 14 passes to reach the times tables (level 8). No one can jump there today. This is advice, not a lock: the game lets any child land.\n\n"}


def write():
    for x in ROWS:
        x["school Grade 2 code (2020)"] = school(x)
    with open(OUT_CSV, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=COLS)
        w.writeheader()
        w.writerows(ROWS)
    return len(ROWS)



# ---------------------------------------------------------------- version 113: Tally Station replaces the six-room ship
BUILT_ON_TALLY = {"J1", "J2", "J3", "J5", "J6", "J7", "J9", "J10", "J11", "J13", "J15"}
ROWS[:] = [x for x in ROWS if not (x["id"].startswith("SD-J") and x["id"][3:] in BUILT_ON_TALLY)]
for x in ROWS:
    if x["id"] == "SD-J1":
        x["name"] = "J1: Station Handbook, chapter 5 (chapters 1 to 4 are built: rows TA-H1 to TA-H4)"
        x["the maths"] = "Read a line graph (a stretch)."
        x["AERO Grade 3"] = ""
    elif x["id"] == "SD-10":
        x["place"], x["galaxy"] = "My ship · Project Second Home", "any"
        x["needs first"] = "a report sent home from a planet"
        x["note"] = "Opened from My ship, so it stayed when the six-room ship was retired (version 113)."
    elif x["id"].startswith("SD-") and not x["id"].startswith("SD-J"):
        x["status"] = "retired (v113)"
        if "stardust_test" in x["checked by"]:      # [139, the main thread's ask] the old ship's play test was removed (9785b86): a retired row names no test of its own
            x["checked by"] = "— (the old ship's play test was removed in 9785b86; the live job's row names its test)"
        x["note"] = ("Retired in version 113: Tally Station replaced the six-room ship. Its code is still in the file; no child can reach it. "
                     + ({"SD-2": "Its chart lives on in TA-4.", "SD-5": "Its tanks live on in TA-12.", "SD-7": "Lives on in TA-8.",
                         "SD-8": "Lives on in TA-14.", "SD-3": "Its idea lives on in TA-3.", "SD-6": "J9 (TA-9) replaces the locker."}.get(x["id"], ""))).strip()


# ---------------------------------------------------------------- version 128: Tally Station's examples come after a miss; version 139: Hethra
for x in ROWS:
    if x["id"].startswith("TA-H"):
        x["what the child does"] = "A worked page, done together (I do, we do, you do), about another quantity; opened from the Bag, or as help after a miss in its job; then an offered check."
    elif x["id"].startswith("TA-") and x["id"] != "TA-R":
        x["note"] = (x["note"] + " Since version 128, help comes after a miss: the job opens first, with \"Show me\"; after a second miss its example is done together (checks/tally_help_test.js).").strip()
r("HE-1", "Hethra (Databa's second world) · the Grit Stone square", "Databa", "D1: The storm watch",
  "Reads three live storms (the grit's side, not the streamer's), drops a pebble in that side's jar; counts each jar on the cloth; fills the pebble board, one pebble for two storms; which side brought the most, and how many more storms than the fewest.",
  "A picture graph with a key of 2 (rows of eight; counts 2 to 16, the largest 10 or more); how many more, in storms.", "3.MD.3", "", 2, "live v139", "yes (seeded)",
  "hethra_test.js", "none (land on Hethra from Galaxy Databa)", "— (the words key and difference; Hands Day's keepsake card is slice 2)", "heD1",
  "Version 139, slice 1 [Proposal: the Databa writer's package]. Placeholder pictures. Help after a miss: the calves and Hussa's loom, done together. python3 -I checks/hethra_numbers_check.py.")

# The skills bank: each of the 72 skills, matched by its name [Proposal]. Not one is asked of a child today.
BANK = {"count_on": "2.NBT.2 (below)", "count_back": "2.NBT.2 (below)", "add_1digit": "2.OA.2 (below)",
        "sub_1digit": "2.OA.2 (below)", "add_2digit_plain": "2.NBT.5 (below)", "sub_2digit_plain": "2.NBT.5 (below)",
        "mult_repeated": "3.OA.1", "mult_2_5_10": "3.OA.7", "div_share": "3.OA.2", "odd_one_out": "2.OA.3 (below)",
        "pv_order": "2.NBT.4 (below)", "pv_partition": "2.NBT.3 (below)", "round10": "3.NBT.1", "round100": "3.NBT.1",
        "ten_more_less": "2.NBT.8 (below)", "hundred_more_less": "2.NBT.8 (below)", "add_2digit_regroup": "2.NBT.5 (below)",
        "sub_2digit_regroup": "2.NBT.5 (below)", "sub_tens": "2.NBT.8 (below)", "add_three": "2.NBT.6 (below)",
        "array_expr": "3.OA.1", "mult_facts": "3.OA.7", "mult_tens": "3.NBT.3", "div_2_5_10": "3.OA.7",
        "div_facts": "3.OA.7", "frac_halves": "2.G.3 (below)", "frac_thirds": "2.G.3 (below)",
        "frac_fourths": "2.G.3 (below)", "frac_model_unit": "3.NF.1", "frac_model": "3.NF.1", "frac_parts": "3.NF.1",
        "frac_set": "4.NF.4 (above)", "add_3digit_plain": "3.NBT.2", "sub_3digit_plain": "3.NBT.2",
        "add_3digit_regroup": "3.NBT.2", "nl_frac": "3.NF.2", "nl_unit": "3.NF.2", "missing_factor": "3.OA.4",
        "missing_add": "2.OA.1 (below)", "clock_hour": "1.MD.3 (below)", "clock_half": "1.MD.3 (below)",
        "clock_five": "2.MD.7 (below)", "clock_minute": "3.MD.1", "clock_elapsed": "3.MD.1", "time_forward": "3.MD.1",
        "perimeter_rect": "3.MD.8", "area_rect": "3.MD.7", "area_count": "3.MD.6", "area_tile": "3.MD.5, 3.MD.7",
        "area_expr": "3.MD.7", "perim_labeled": "3.MD.8", "shape_sides": "2.G.1 (below)", "shape_basic": "2.G.1 (below)",
        "shape_more": "2.G.1 (below), 3.G.1 (part: names only)", "coord_what": "5.G.1 (above)", "coord_read": "5.G.1 (above)", "coord_plot": "5.G.1 (above)",
        "sym_line": "4.G.3 (above)", "sym_count": "4.G.3 (above)", "picto_read": "2.MD.10 (below)",
        "bar_build": "2.MD.10 (below)", "bar_build_multi": "3.MD.3", "bar_read": "2.MD.10 (below)",
        "picto_addsub": "2.MD.10 (below)", "bar_addsub": "2.MD.10 or 3.MD.3", "bar_multi": "3.MD.3",
        "picto_multi": "3.MD.3", "money_change": "2.MD.8 (below)", "coins_whole": "2.MD.8 (below)",
        "coins_spend": "2.MD.8 (below)", "coins_equal": "2.MD.8 (below)", "coins_decimal": "4.MD.2 (above)"}


def ladder():
    import json
    for line in open(os.path.join(ROOT, GAME), encoding="utf-8"):
        if line.startswith("const LADDER = "):
            return json.loads(line[line.index("["):line.rindex("]") + 1])
    raise SystemExit("LADDER not found in the game")


def cell(v):
    return str(v).replace("|", "/").replace("\n", " ")


MDCOLS = ["id", "name", "what the child does", "the maths", "AERO Grade 3", "below or above Grade 3", "depth (DOK)",
          "school Grade 2 code (2020)", "status", "own numbers for each child", "checked by", "needs first", "earns", "note"]
HEAD = ["#", "Task", "What the child does", "The maths", "AERO Grade 3", "Below or above", "DOK", "School G2", "Status",
        "Own numbers?", "Checked by", "Needs first", "Earns", "Note"]
TITLES = ["1. The KIS Station (15 tasks, a secret, the battle)", "2. The asteroid belt (14 levels)",
          "3. Quick practice on the planets", "4. Planet Voltara (Galaxy Numerix)",
          "5. Galactic Trade and the 20 small worlds (Galaxy Numerix)", "6. Planet Chronosia (Galaxy Metrica)",
          "7. Planet Brindaro (was Lengthar) (Galaxy Metrica)", "8. Planet Xylophora (Galaxy Metrica)",
          "9. Galaxy Databa: Operation Stardust (Tally Station) and Hethra",
          "10. Algora, the big world (Galaxy Patternox): a test page, not on the class link",
          "11. Planned: designed, not built", "12. Retired: no longer reachable"]


def grp(x):
    i = x["id"]
    if x["status"].startswith("designed"):
        return 10
    if x["status"].startswith("retired"):
        return 11
    for n, pre in enumerate(["ST-", "BELT-", "QP-", "VO-", ("TR-", "SW-"), "CH-", "LE-", "XY-", ("TA-", "SD-", "HE-"), "AL-"]):
        if i.startswith(pre):
            return n
    return None


def table(rows):
    out = ["| " + " | ".join(HEAD) + " |", "|" + "---|" * len(HEAD)]
    for x in rows:
        out.append("| " + " | ".join(cell(x[c]) for c in MDCOLS) + " |")
    return "\n".join(out)


def write_md():
    parts = []
    for n, title in enumerate(TITLES):
        rs = [x for x in ROWS if grp(x) == n]
        parts.append(f"## {title}\n\n{LEAD.get(n, '')}{table(rs)}\n")
    left = [x["id"] for x in ROWS if grp(x) is None and x["id"] != "SB"]
    assert not left, left
    lad = ladder()
    assert len(lad) == len(BANK) and all(l[0] in BANK for l in lad), "the skills bank changed: update BANK"
    bank = ["| Skill | Band (Marc's engine) | Filed under | AERO |", "|---|---|---|---|"]
    bank += [f"| {l[1]} (`{l[0]}`) | {l[3]} | {cell(l[5])} | {BANK[l[0]]} |" for l in lad]
    sb = [x for x in ROWS if x["id"] == "SB"][0]
    head = open(os.path.join(HERE, "standards_tracker_intro.md"), encoding="utf-8").read()
    body = head + "\n" + "\n".join(parts) + "\n## 13. The skills bank: built, tested, 2 of 72 asked\n\n" + \
        f"{sb['what the child does']} It is checked by {sb['checked by']}. Its 72 skills, each matched to AERO by its name and band only (I did not read every question) [Proposal]:\n\n" + \
        "\n".join(bank) + "\n"
    open(OUT_MD, "w", encoding="utf-8").write(body)


if __name__ == "__main__":
    n = write()
    write_md()
    by = {}
    for x in ROWS:
        by[x["status"].split(" (")[0]] = by.get(x["status"].split(" (")[0], 0) + 1
    print(f"{n} rows written to {os.path.relpath(OUT_CSV, ROOT)}")
    for k, v in sorted(by.items()):
        print(f"  {k}: {v}")
