"""Painted Chronosia, step 1 (8 December): the visible-things list, checked against the test page and its own rules.
Run from the repo root:  python3 -I checks/chronosia_visible_check.py [--merge part_A.json part_B.json ...] [--md]
  --merge  joins the drafted parts into design/chronosia/chronosia_visible_things.json (keeps 'about' and 'look')
  --md     rewrites the count table in design/chronosia/chronosia_visible_things.md (between COUNT: start / end)
The rules (CLAUDE.md; Marc, 2 December: everything a child can see, or read about, is really there):
  1. every tap on every Chronosia screen of the test page (docs/rooms/index.html), every cut-out placed there and every face
     the game draws, is the 'spot' of at least one thing;
  2. every thing answers look at, look under, look behind and look in, and no answer only says "nothing";
  3. no sentence is used more than five times in the whole list;
  4. no line names the maths as a job ("count the", "add the", "measure the") or talks about the game;
  5. ids are unique on a screen; every box lies inside the picture; carry is one of carry / big / fixed / gap / far;
  6. an 'invites' button is the thing's own verb, or "Try something from your Bag" for a clear secret; at most two a thing."""
import json, re, sys, os, collections
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'design', 'chronosia', 'chronosia_visible_things.json')
MD = os.path.join(ROOT, 'design', 'chronosia', 'chronosia_visible_things.md')
PAGE = os.path.join(ROOT, 'docs', 'rooms', 'index.html')
ABOUT = ("Every thing a child can see on each painted Chronosia screen, or read about in its words, with what it answers to look at, "
         "look under, look behind and look in. Boxes are in the test page's picture units (2000 x 1125). carry: carry / big / fixed / gap / far. "
         "painted_in: the board code of the screen, or the sheet of a cut-out; null: the game draws it. spot: the test page's tap it is (or is part of). "
         "invites [Marc, 8 December]: null, or a button in the thing's own verb, or 'Try something from your Bag' for a clear secret. "
         "states: the 'at' line after the day turns (evening) or once a find is done (later). Every line is a DRAFT for the main thread. "
         "The painted Chronosia builder, 8 December 2026.")
LOOK = "A tap looks (at). Under, behind and in are typed, or a button where a thing invites it. Looking at a thing never does the looking under."
FACES = {'hollow': ['birthClocks'], 'tower': ['smallClocks']}   # painted frames whose faces the game draws over
BAD = [r'\bcount (the|them|it|how)\b', r'\badd (the|them|up)\b', r'\bmeasure\b', r'\bpattern\b', r'\btest page\b', r'\bbutton\b', r'\bMarc\b', r'\bincorrect\b']

def page_spots():
    """Every Chronosia room's taps, cut-outs and drawn faces, read from the test page with node (the page's own data)."""
    import subprocess
    js = r"""
const fs=require('fs');const src=fs.readFileSync(process.argv[1],'utf8');let HOST=null;
eval(src.slice(src.indexOf('var ROOMS = {'),src.indexOf('  var PERMS')).replace('var ROOMS','globalThis.ROOMS'));
const o={};for(const id in ROOMS){const R=ROOMS[id];if(R.world!=='chrono')continue;o[id]={spots:R.spots.map(s=>s.id),exits:R.spots.filter(s=>s.exit).map(s=>s.id),props:(R.props||[]).map(p=>p.id),draws:(R.draws||[]).map(d=>d.kind).concat(R.clock?['greatClock']:[]).concat(R.clocks?['doorClocks']:[]).concat(R.wisps?['wisps']:[])};}
console.log(JSON.stringify(o));"""
    r = subprocess.run(['node', '-e', js, PAGE], capture_output=True, text=True, check=True)
    return json.loads(r.stdout)

def main():
    args = sys.argv[1:]
    if '--merge' in args:
        parts = [a for a in args if a.endswith('.json')]
        screens = {}
        for f in parts:
            d = json.load(open(f))
            for k, v in d.items():
                if k in screens: raise SystemExit(f'{k} is in two parts')
                screens[k] = v
        P0 = page_spots()
        for room, v in screens.items():      # a cut-out (person, creature, thing) is its own tap on the page: its id is its spot
            for t in v['things']:
                norm = lambda x: x.replace('_', '').lower()
                hit = [q for q in (P0.get(room) or {}).get('props', []) if norm(q) == norm(t['id'])]
                if not t.get('spot') and hit: t['spot'] = hit[0]
                if room in FACES and t['id'] in FACES[room]: t['painted_in'] = None
        json.dump({'about': ABOUT, 'look': LOOK, 'screens': screens}, open(OUT, 'w'), indent=1, ensure_ascii=False)
        print('merged', len(screens), 'screens into', os.path.relpath(OUT, ROOT))
    data = json.load(open(OUT)); S = data['screens']; P = page_spots(); fails = []
    lines = collections.Counter(); where = collections.defaultdict(list)
    for room, sp in P.items():
        if room not in S: fails.append(f'{room}: not in the list'); continue
        things = S[room]['things']; ids = [t['id'] for t in things]
        if len(ids) != len(set(ids)): fails.append(f'{room}: two things share an id')
        covered = {t.get('spot') for t in things}
        for s in sp['spots'] + sp['props']:
            if s not in covered: fails.append(f'{room}: the tap {s} is no thing\'s spot')
        drawn = [t for t in things if t.get('painted_in') is None]
        if sp['draws'] and not drawn: fails.append(f'{room}: the game draws {sp["draws"]} but no thing has painted_in null')
        for t in things:
            for k in ('at', 'under', 'behind', 'in'):
                v = (t.get(k) or '').strip()
                if not v: fails.append(f'{room}.{t["id"]}: no {k}'); continue
                if re.fullmatch(r'(?i)\s*(nothing|nothing\.|there is nothing( here)?\.?)\s*', v): fails.append(f'{room}.{t["id"]}.{k}: only "nothing"')
                lines[v] += 1; where[v].append(f'{room}.{t["id"]}.{k}')
                for b in BAD:
                    if re.search(b, v, re.I): fails.append(f'{room}.{t["id"]}.{k}: "{v}" ({b})')
            for k, v in (t.get('states') or {}).items(): lines[v] += 1; where[v].append(f'{room}.{t["id"]}.{k}')
            al = t.get('alt')   # [126.1] the lines once a flag is on (the mended White Arch): the same rules as the thing's own lines
            if al:
                if not al.get('flag'): fails.append(f'{room}.{t["id"]}: alt without a flag')
                for k in ('at', 'under', 'behind', 'in'):
                    v = (al.get(k) or '').strip()
                    if not v: continue
                    lines[v] += 1; where[v].append(f'{room}.{t["id"]}.alt.{k}')
                    for b in BAD:
                        if re.search(b, v, re.I): fails.append(f'{room}.{t["id"]}.alt.{k}: "{v}" ({b})')
            b = t.get('box')
            if not (isinstance(b, list) and len(b) == 4 and 0 <= b[0] < b[2] <= 2000 and 0 <= b[1] < b[3] <= 1125): fails.append(f'{room}.{t["id"]}: box {b}')
            if t.get('carry') not in ('carry', 'big', 'fixed', 'gap', 'far'): fails.append(f'{room}.{t["id"]}: carry {t.get("carry")}')
            inv = t.get('invites')
            if inv:
                invs = inv if isinstance(inv, list) else [inv]
                if len(invs) > 2: fails.append(f'{room}.{t["id"]}: more than two buttons')
                for i in invs:
                    if i.get('kind') == 'bag' and i.get('button') != 'Try something from your Bag': fails.append(f'{room}.{t["id"]}: a clear secret names its item: {i.get("button")}')
                    if re.match(r'(?i)look (under|behind|in)\b', i.get('button', '')): fails.append(f'{room}.{t["id"]}: a generic look button: {i.get("button")}')
    for v, n in lines.items():
        if n > 5: fails.append(f'used {n} times: "{v}" ({", ".join(where[v][:6])}...)')
    n_things = sum(len(S[r]['things']) for r in S)
    print(f'{len(S)} screens, {n_things} things, {sum(lines.values())} lines ({len(lines)} different)')
    if '--md' in args:
        rows = ['| Screen | Board | Things | Could be carried | Invite a touch | Drawn by the game |', '|---|---|---|---|---|---|']
        for r, v in S.items():
            th = v['things']; rows.append(f"| {v.get('name', r)} | {v.get('board', '')} | {len(th)} | {sum(t['carry'] == 'carry' for t in th)} | {sum(bool(t.get('invites')) for t in th)} | {sum(t.get('painted_in') is None for t in th)} |")
        rows.append(f"| **All** | | **{n_things}** | {sum(t['carry'] == 'carry' for v in S.values() for t in v['things'])} | {sum(bool(t.get('invites')) for v in S.values() for t in v['things'])} | {sum(t.get('painted_in') is None for v in S.values() for t in v['things'])} |")
        md = open(MD).read(); a = md.index('<!-- COUNT: start -->') + len('<!-- COUNT: start -->'); z = md.index('<!-- COUNT: end -->')
        open(MD, 'w').write(md[:a] + '\n' + '\n'.join(rows) + '\n' + md[z:]); print('the count table is written')
    for f in fails: print('FAIL', f)
    print('RESULT:', 'PASS' if not fails else f'{len(fails)} FAILED'); return 1 if fails else 0

if __name__ == '__main__': sys.exit(main())
