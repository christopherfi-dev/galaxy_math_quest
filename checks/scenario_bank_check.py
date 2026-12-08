"""Check the story-problem bank (content/scenario_bank_numerix.json).   [Proposal]

Each scenario wraps one tested number rule in a short story set in Marc's world.
Code picks the numbers and knows the answer. The story only carries them.

This script checks every scenario:
  - it names a real rule, and uses exactly the numbers that rule gives
  - no sentence is longer than 15 words (the Math Skills limit for word problems)
  - no long or rare word slips in
  - every rule has at least 3 scenarios, and no two scenarios are the same
  - the story, filled with numbers from 2,000 seeds, still reads correctly

Run:  python3 checks/scenario_bank_check.py     (standard library only)
"""
import json, os, random, re, collections

HERE = os.path.dirname(os.path.abspath(__file__))
BANK = json.load(open(os.path.join(HERE, "..", "content", "scenario_bank_numerix.json"), encoding="utf-8"))
NEEDS = {"pv_order": {"a", "b", "c"}, "pv_partition": {"n", "eq"}, "round10": {"n"}, "round100": {"n"}, "count_on": {"s1", "s2", "s3"},
         "odd_one_out": {"x", "y", "z", "kind"}, "add_1digit": {"a", "b"}, "sub_1digit": {"a", "b"}, "add_2digit_plain": {"a", "b"},
         "sub_2digit_plain": {"a", "b"}, "add_2digit_regroup": {"a", "b"}, "sub_2digit_regroup": {"a", "b"}, "mult_repeated": {"g", "e"},
         "mult_2_5_10": {"g", "e"}, "mult_facts": {"g", "e"}, "div_share": {"t", "d"}, "div_2_5_10": {"t", "d"}, "div_facts": {"t", "d"},
         "ten_more_less": {"n", "d"}, "hundred_more_less": {"n", "d"}, "count_back": {"s1", "s2", "s3"}, "sub_tens": {"a", "b"}, "add_three": {"a", "b", "c"},
         "add_3digit_plain": {"a", "b"}, "add_3digit_regroup": {"a", "b"}, "sub_3digit_plain": {"a", "b"}, "mult_tens": {"g", "e"}, "missing_add": {"a", "s"},
         "missing_factor": {"g", "p"}, "frac_set": {"num", "den", "t"}, "time_forward": {"t1", "t2", "unit"}, "perimeter_rect": {"l", "w"}, "area_rect": {"l", "w"}, "money_change": {"a"},
         # picture rules: most of the numbers are in the picture, so the story carries few or none
         **{r: set() for r in ("clock_hour", "clock_half", "clock_five", "clock_minute", "area_count", "area_tile", "area_expr", "perim_labeled", "frac_halves", "frac_thirds",
                               "coins_whole", "coins_equal", "coins_decimal", "frac_parts", "array_expr", "shape_basic", "shape_more", "sym_count", "sym_line", "coord_read")},
         "clock_elapsed": {"unit"}, "frac_fourths": {"word"}, "coins_spend": {"c"}, "bar_read": {"topic", "cat"}, "picto_read": {"topic", "cat"}, "bar_addsub": {"topic", "q"}, "bar_multi": {"topic", "q"},
         "picto_addsub": {"topic", "q"}, "picto_multi": {"topic", "q"}, "bar_build": {"topic"}, "bar_build_multi": {"topic"}, "frac_model_unit": {"num", "den"},
         "frac_model": {"num", "den"}, "nl_unit": {"num", "den"}, "nl_frac": {"num", "den"}, "shape_sides": {"what"}, "coord_plot": {"x", "y"}, "coord_what": {"x", "y"}}
# long words that are fine here: they are names from Marc's world, or taught maths words
OK_LONG = {"flavorburst", "flavorbursts", "gumblefish", "butterflies", "butterfly", "asteroids", "asteroid", "light-years", "altogether", "equally", "100-baht", "pictograph"}
# the first 34 rules are number rules. The rest are picture rules: clocks, graphs, grids, fractions, shapes and star maps.


def sample(rule, r):
    extra = {"ten_more_less": {"n": 351, "d": "more"}, "hundred_more_less": {"n": 531, "d": "less"}, "count_back": {"s1": 500, "s2": 400, "s3": 300}, "sub_tens": {"a": 70, "b": 20},
             "add_three": {"a": 18, "b": 29, "c": 39}, "add_3digit_plain": {"a": 431, "b": 254}, "add_3digit_regroup": {"a": 149, "b": 174}, "sub_3digit_plain": {"a": 764, "b": 534},
             "mult_tens": {"g": 7, "e": 30}, "missing_add": {"a": 3, "s": 15}, "missing_factor": {"g": 7, "p": 28}, "frac_set": {"num": 3, "den": 4, "t": 32},
             "time_forward": {"t1": "3:10", "t2": "3:45", "unit": "minutes"}, "perimeter_rect": {"l": 12, "w": 3}, "area_rect": {"l": 7, "w": 4}, "money_change": {"a": 55}}
    pics = {"topic": "the butterflies in the garden", "cat": "white butterflies", "q": "How many more white butterflies than pink butterflies are there?", "unit": "minutes", "num": 3, "den": 8, "what": "corners (vertices)", "x": 4, "y": 2, "word": "quarters", "c": 35}
    if rule in extra: return extra[rule]
    if not NEEDS[rule] or NEEDS[rule] <= set(pics): return pics
    if rule in ("add_1digit",): return {"a": r.randint(1, 9), "b": r.randint(1, 9)}
    if rule == "sub_1digit": a = r.randint(2, 18); return {"a": a, "b": r.randint(max(1, a - 9), min(9, a - 1))}
    if rule.startswith("add_") or rule.startswith("sub_"): return {"a": r.randint(50, 99), "b": r.randint(10, 49)}
    if rule.startswith("mult_"): return {"g": r.randint(2, 10), "e": r.randint(2, 10)}
    if rule.startswith("div_"): d = r.randint(2, 10); return {"t": d * r.randint(2, 10), "d": d}
    if rule == "pv_order": a, b, c = r.sample(range(100, 1000), 3); return {"a": a, "b": b, "c": c}
    if rule == "pv_partition": return {"n": 637, "eq": "637 = 600 + 30 + __"}
    if rule in ("round10", "round100"): return {"n": r.randint(101, 949)}
    if rule == "count_on": return {"s1": 300, "s2": 310, "s3": 320}
    return {"x": 14, "y": 27, "z": 30, "kind": r.choice(["odd", "even"])}


def main():
    bad, seen, per = [], set(), collections.Counter()
    for i, s in enumerate(BANK):
        tag = f"#{i} {s['rule']}"
        if s["rule"] not in NEEDS: bad.append(tag + ": unknown rule"); continue
        per[s["rule"]] += 1
        used = set(re.findall(r"\{(\w+)\}", s["text"] + " " + s["ask"]))
        if used != NEEDS[s["rule"]]: bad.append(f"{tag}: uses {sorted(used)}, rule gives {sorted(NEEDS[s['rule']])}")
        if s["where"] not in ("station", "voltara", "space", "xylophora"): bad.append(tag + ": unknown place")      # xylophora: the origami herder's shape lines (29 November, the standards builder)
        key = s["text"] + s["ask"]
        if key in seen: bad.append(tag + ": repeated scenario")
        seen.add(key)
        r = random.Random(i)
        for _ in range(2000 // len(BANK) + 1):
            full = (s["text"] + " " + s["ask"]).format(**sample(s["rule"], r))
            for sent in re.split(r"(?<=[.?!])\s+", full):
                n = len(sent.split())
                if n > 15: bad.append(f"{tag}: {n} words in one sentence: {sent}")
        for w in re.findall(r"[A-Za-z][A-Za-z'-]+", s["text"] + " " + s["ask"]):
            if len(w) > 9 and w.lower() not in OK_LONG: bad.append(f"{tag}: long word '{w}'")
    # the game holds a copy of this file (const BANK). They must be the same, or a child reads lines that were never checked.
    game = open(os.path.join(HERE, "..", "prototypes", "kis_station_sketch.html"), encoding="utf-8").read()
    gl = [l for l in game.split("\n") if l.startswith("const BANK = [")]
    if len(gl) != 1 or json.loads(gl[0][len("const BANK = "):].rstrip().rstrip(";")) != BANK: bad.append("the game's BANK is not the same as content/scenario_bank_numerix.json")
    # [6 December] the game adds six lines in code (v120: Operation Stardust's Station Handbook graphs, BANK.push), outside the content file. Allowed only if they
    # are checked here too, the same way: each line, filled with every Stardust graph topic and every question the game can ask, keeps every sentence to 15 words,
    # no long word slips in, and it uses only what the game's graph rules give it ({topic}, {cat}, {q}). Any other BANK.push fails, as before.
    pushes = re.findall(r"^\[([^\]]*)\]\.forEach\(rule => BANK\.push\(", game, re.M)
    if game.count("BANK.push(") != len(pushes) or len(pushes) != 1: bad.append("the game adds lines to BANK outside the content file (not the checked Stardust graph lines)")
    else:
        import subprocess
        i0, i1 = game.index("THEMES.stardust = ["), game.index("function graphData(")
        js = "const THEMES = {}, BANK = [];\n" + game[i0:i1] + "\nconst out = []; BANK.forEach(s => THEMES.stardust.forEach(th => th.cats.forEach(a => th.cats.forEach(b => { if (a === b) return; const A = { label: a[0], name: a[1] }, B = { label: b[0], name: b[1] };\n  [thOne(th, A), thMore(th, A, B), thBoth(th, A, B)].forEach(q => out.push({ rule: s.rule, text: s.text, ask: s.ask, full: (s.text + ' ' + s.ask).replace(/\\{topic\\}/g, th.topic).replace(/\\{cat\\}/g, A.name).replace(/\\{q\\}/g, q) })); }))));\nconsole.log(JSON.stringify(out));"
        try:
            filled = json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, timeout=60).stdout)
        except Exception as e:
            filled = []; bad.append("the game's Stardust graph lines could not be filled in to check: " + str(e)[:80])
        rules = sorted({f["rule"] for f in filled})
        for f in filled:
            tag = "the game's Stardust line " + f["rule"]
            if f["rule"] not in NEEDS: bad.append(tag + ": unknown rule")
            used = set(re.findall(r"\{(\w+)\}", f["text"] + " " + f["ask"]))
            if not used <= {"topic", "cat", "q"}: bad.append(f"{tag}: uses {sorted(used)}, the graph rules give topic, cat and q")
            for sent in re.split(r"(?<=[.?!])\s+", f["full"]):
                if len(sent.split()) > 15: bad.append(f"{tag}: {len(sent.split())} words in one sentence: {sent}")
            for w in re.findall(r"[A-Za-z][A-Za-z'-]+", f["full"]):
                if len(w) > 9 and w.lower() not in OK_LONG: bad.append(f"{tag}: long word '{w}'")
        print(f"The game's own Stardust graph lines: {len(rules)} rules ({', '.join(rules)}), {len(filled)} filled lines checked.")
    for rule in NEEDS:
        if per[rule] < 3: bad.append(f"{rule}: only {per[rule]} scenarios")
    words = [len(re.split(r"(?<=[.?!])\s+", s["text"])[0].split()) for s in BANK]
    print(f"{len(BANK)} scenarios for {len(per)} rules. {min(per.values())} to {max(per.values())} for each rule.")
    print("Places:", dict(collections.Counter(s["where"] for s in BANK)))
    print(f"Longest first sentence: {max(words)} words. Average: {sum(words)/len(words):.1f} words.")
    for b in sorted(set(bad)): print("  PROBLEM", b)
    print("RESULT:", "PASS" if not bad else "FAIL")


if __name__ == "__main__":
    main()
