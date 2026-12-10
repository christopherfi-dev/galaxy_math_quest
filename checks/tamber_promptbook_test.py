"""Check the Tamber prompt book and the visible-things list (the Tamber thread, 8 December 2026).
Run from the repo root:  python3 -I checks/tamber_promptbook_test.py
It does not use the generator. It reads the files as Marc and the builder have them, and proves:
  1. every picture code is unique, and every grey box sits under its own header (code, Attach, Save as) with a check line;
  2. every box is complete: a screen box carries the whole style paragraph and its ways out; a second picture says
     "change nothing else"; a sheet is on magenta; a close-up says it is one;
  3. every picture a header asks to attach is in the attach zip or made earlier in the book;
  4. every thing in the visible-things list (24 screens) answers look at / under / behind / in, and is asked for, in
     its own words, in the box of the picture it names (a screen, or a magenta sheet), or is marked as drawn by the game;
  5. no box asks Gemini to paint a word, a number, a sign, a handprint or a mark: outside "no ..." clauses, no such
     words, and no digits except 16:9 and percentages;
  6. the ways out match the package's world_graph.json, and a way out on one screen's left is the other's right;
  7. the counting table adds up to the boxes in the book."""
import re, json, sys, os, zipfile

BOOK = 'proposals/GMQ_Tamber_Prompts_v1_2026-12-08.md'
VJ = 'design/tamber/tamber_visible_things.json'
GRAPH = 'design/tamber/Tamber_Handoff_2026-12-08/data/world_graph.json'
ZIP = 'proposals/GMQ_Tamber_Prompts_v1_2026-12-08_attach.zip'
ATTACH_FILES = ['Ilvo_Frost_Combs.jpeg', 'Fessk_Humming_Houses.jpeg', 'CT1_new_chat.webp', 'docking_dark.jpg']
md = open(BOOK).read()
V = json.load(open(VJ))
G = json.load(open(GRAPH))
fails = []
def bad(m): fails.append(m)

# ---- 1. headers and boxes ------------------------------------------------------------------------------------------
parts = md.split('```\n')
boxes = []   # (code, header line, box, text after)
for k in range(1, len(parts), 2):
    before = [l for l in parts[k - 1].strip().split('\n') if l.strip()]
    head = before[-1] if before else ''
    m = re.search(r'Save as `([A-Za-z0-9_]+)\.png`', head)
    if not m:
        bad(f'a box with no "Save as" header: {head[:80]}'); continue
    code = m.group(1)
    after = parts[k + 1] if k + 1 < len(parts) else ''
    boxes.append((code, head, parts[k].rstrip('\n'), after))
codes = [b[0] for b in boxes]
book_codes = [c for c in codes if not c.startswith('sample_')]
dups = {c for c in codes if codes.count(c) > 1}
if dups: bad(f'codes used twice: {sorted(dups)}')
for c in book_codes:
    if not re.fullmatch(r'T[SC]\d\d[a-z]?|T[UP]\d', c): bad(f'{c}: not a Tamber code')
BOX = {c: b for c, h, b, a in boxes}
HEAD = {c: h for c, h, b, a in boxes}
for c, h, b, a in boxes:
    if not h.startswith(f'**{c} ') and not c.startswith('sample_') and not h.startswith(f'**Sample'):
        bad(f'{c}: the header does not start with its code')
    if 'Attach ' not in h: bad(f'{c}: no Attach in the header')
    if not c.startswith('sample_') and not a.lstrip().startswith('*Check:*'): bad(f'{c}: no check line under the box')

# ---- 2. every box complete -------------------------------------------------------------------------------------------
NEG = 'No text, letters, numbers, signs, symbols or handprints anywhere'
for c, h, b, a in boxes:
    if NEG not in b: bad(f'{c}: the no-text sentence is missing')
    if '(outdoor screen)' in h or '(cave screen)' in h or c.startswith('sample_'):
        for need in ['The look:', 'The light:', 'The camera:', 'Wide 16:9 picture', 'The bottom eighth of the picture is plain',
                     'The place:', 'Ways out:', 'no part of the picture is black' if ('outdoor' in h or c.startswith('sample_')) else 'never black']:
            if need not in b: bad(f'{c}: missing "{need}"')
        if '(outdoor screen)' in h and '37% of the way down' not in b: bad(f'{c}: the outdoor camera line is missing')
        if '(cave screen)' in h and '40% of the way down' not in b: bad(f'{c}: the cave camera line is missing')
    elif '(the same picture changed)' in h:
        for need in ['Draw exactly the attached picture again', 'exactly the same camera', 'Change nothing else']:
            if need not in b: bad(f'{c}: missing "{need}"')
        base = re.search(r'Attach `([A-Za-z0-9]+)` only', h)
        prev = c[:-1] if c[-1] in 'bx' else c[:-1] + chr(ord(c[-1]) - 1)  # x: an extra copy of the first picture
        if not base or base.group(1) != prev: bad(f'{c}: a changed picture must attach only the one before it ({prev})')
    elif '(magenta sheet)' in h:
        for need in ['plain, flat, bright magenta background', 'Spread out and not touching', 'No shadows on the background']:
            if need not in b: bad(f'{c}: missing "{need}"')
    elif '(close-up backdrop)' in h:
        for need in ['This is a close-up', 'Wide 16:9 picture', 'The place:']:
            if need not in b: bad(f'{c}: missing "{need}"')
    else:
        bad(f'{c}: the header does not say what kind of picture it is')

# ---- 3. attachments exist or were made earlier -------------------------------------------------------------------------
zipped = set()
if os.path.exists(ZIP):
    zipped = {os.path.basename(n) for n in zipfile.ZipFile(ZIP).namelist()}
    for f in ATTACH_FILES:
        if f not in zipped: bad(f'the attach zip lacks {f}')
else:
    bad(f'{ZIP} is missing')
made = set()
for c, h, b, a in boxes:
    att = h.split('Attach ', 1)[1].split('Save as')[0]
    for name in re.findall(r'`([^`]+)`', att):
        if name in ATTACH_FILES: continue
        if c.startswith('sample_') and name in ATTACH_FILES: continue
        if name not in made: bad(f'{c}: attaches {name}, which is not made before it')
    if not c.startswith('sample_'): made.add(c)

# ---- 4. the visible-things list ------------------------------------------------------------------------------------------
want = [f'TS{i:02d}' for i in range(1, 13)] + [f'TC{i:02d}' for i in range(1, 13)]
if sorted(V['screens']) != sorted(want): bad(f'visible list screens: {sorted(V["screens"])}')
MATHS = re.compile(r'\b(measur\w*|fractions?|multiples?|multipl\w*|quarters?|area|equals?|total|sum|subtract\w*|divid\w*|plus|minus|metres?|lcm|common multiples?)\b', re.I)
ORDERS = re.compile(r"^(Type|Tap|Pull|Push|Turn|Go|Climb|Try|Take|Put|Use|Look|Find|Help|Hum|Press|Lift|Walk|Come|Bring|Give|Choose|Pick|Fit|Fill|Set|Count|Match|Remember)\b")
n = 0
for sc, s in V['screens'].items():
    if sc not in BOX: bad(f'{sc}: a screen with no box'); continue
    ids = [t['id'] for t in s['things']]
    if len(ids) != len(set(ids)): bad(f'{sc}: a thing id used twice')
    for t in s['things']:
        n += 1
        for key in ('at', 'under', 'behind', 'in'):
            if not (t.get(key) or '').strip(): bad(f'{sc}/{t["id"]}: no answer for look {key}')
        if t['carry'] not in ('carry', 'big', 'fixed', 'gap', 'far'): bad(f'{sc}/{t["id"]}: carry is {t["carry"]}')
        if not t['words']: bad(f'{sc}/{t["id"]}: no words a child might type')
        src = t['painted_in']
        if src is None:
            if '(the game draw' not in t['at'] and not t.get('note'): bad(f'{sc}/{t["id"]}: not painted, and no note saying who draws it')
            continue
        if src not in BOX: bad(f'{sc}/{t["id"]}: painted in {src}, which has no box'); continue
        if not t['paint'] or t['paint'] not in BOX[src]: bad(f'{sc}/{t["id"]}: "{t["paint"]}" is not in the box of {src}')
        if src.startswith('TP') and t['carry'] == 'fixed': bad(f'{sc}/{t["id"]}: a cut-out marked fixed')
        # looking at a thing never gives away a find under it
        if t['carry'] != 'gap':
            for w in ('Under it', 'under it:', 'Underneath:'):
                if w in t['at']: bad(f'{sc}/{t["id"]}: "look at" tells what is under it')
        # the lines a child reads: drafts in the drafts' voice; no builder notes, numbers, maths words or orders
        if t.get('draft') != 'story editor': bad(f'{sc}/{t["id"]}: not marked as a draft for the story editor')
        lines = [t['at'], t['under'], t['behind'], t['in']] + list(t.get('states', {}).values())
        for line in lines:
            if '(the game' in line or 'game draws' in line: bad(f'{sc}/{t["id"]}: a builder note in a child\'s line: {line[:60]}')
            if re.search(r'\d', line): bad(f'{sc}/{t["id"]}: a digit in a child\'s line: {line[:60]}')
            if MATHS.search(line): bad(f'{sc}/{t["id"]}: names the maths: {line[:60]}')
            for sent in re.split(r'(?<=[.!?:])\s+', line):
                if ORDERS.match(sent): bad(f'{sc}/{t["id"]}: an order or a job ask: {sent[:60]}')
    for k in s.get('states', []):
        if k not in BOX: bad(f'{sc}: state {k} has no box')
if n < 200: bad(f'only {n} visible things')
# the shared things, listed once
for where, code in (('outdoor', 'TS01'), ('cave', 'TC02')):
    e = V.get('everywhere', {}).get(where)
    if not e: bad(f'no everywhere list for {where}'); continue
    for t in e['things']:
        for key in ('at', 'under', 'behind', 'in'):
            if not (t.get(key) or '').strip(): bad(f'everywhere/{t["id"]}: no answer for look {key}')
        if t['paint'] not in BOX[code]: bad(f'everywhere/{t["id"]}: "{t["paint"]}" is not in the style words')
        if t.get('draft') != 'story editor': bad(f'everywhere/{t["id"]}: not marked as a draft')
# no answer repeated more than five times, and none that only says nothing is there
from collections import Counter
allrows = [t for s in V['screens'].values() for t in s['things']] + [t for e in V.get('everywhere', {}).values() for t in e['things']]
cnt = Counter(t[k] for t in allrows for k in ('at', 'under', 'behind', 'in'))
for line, k in cnt.items():
    if k > 5: bad(f'a line used {k} times: {line[:60]}')
    if re.fullmatch(r"You find nothing\b.*|Nothing (is |hides )?(under|behind|inside|in)\b.*|There is nothing (inside|under|behind).*|Nothing behind it\.", line):
        bad(f'an answer that only says nothing: {line}')
# invites: null or verb, hint, find; after: a real picture code
for sc, s in V['screens'].items():
    for t in s['things']:
        if 'invites' not in t: bad(f'{sc}/{t["id"]}: no invites field')
        elif t['invites'] is not None and not all((t['invites'].get(k) or '').strip() for k in ('verb', 'hint', 'find')):
            bad(f'{sc}/{t["id"]}: invites needs a verb, a hint and a find')
        for k in t.get('after', {}):
            if k not in BOX: bad(f'{sc}/{t["id"]}: after {k}, which is no picture')
nb = sum(1 for s in V['screens'].values() for t in s['things'] if t.get('invites'))
if nb > 2 * len(V['screens']): bad(f'{nb} invites: more than two buttons a screen on average')

# ---- 5. nothing asks for a word, a number, a sign or a mark ---------------------------------------------------------------
FORBID = re.compile(r'\b(writ\w*|label\w*|letter\w*|words?|numbers?|numerals?|digits?|text|signs?|symbols?|hand ?prints?|'
                    r'prints?|notch\w*|marks?|marked|tall(y|ies)|arrows?|initials?|names?|stamp\w*|carved with)\b', re.I)
NEGWORDS = re.compile(r'(^|\s)(no|not|nothing|without|never|blank)\b', re.I)
for c, h, b, a in boxes:
    body = b.replace(NEG, '')
    for clause in re.split(r'[.;:]\s', body):
        for m in FORBID.finditer(clause):
            pre = clause[:m.start()]
            if NEGWORDS.search(pre): continue
            bad(f'{c}: asks for "{m.group(0)}" in: {clause.strip()[:110]}')
    digits = re.sub(r'16:9|\d+%', '', body)
    if re.search(r'\d', digits): bad(f'{c}: a digit in the box: {re.findall(r".{20}\d.{10}", digits)[:2]}')

for c, h, b, a in boxes:
    cap = a.split('\n\n')[0]
    if MATHS.search(cap): bad(f'{c}: the caption under the box names the maths: {MATHS.search(cap).group(0)}')

# ---- 6. the ways out ----------------------------------------------------------------------------------------------------------
def mapcode(x): return ('TS' if x[0] == 'T' else 'TC') + x[1:]
EX = {sc: s['exits'] for sc, s in V['screens'].items()}
pairs = set()
for r in G['routes']:
    a, b2 = mapcode(r['from']), mapcode(r['to'])
    pairs.add((a, b2))
    if r['two_way']: pairs.add((b2, a))
for a, b2 in pairs:
    if b2 not in EX.get(a, {}).values(): bad(f'{a} has no way out to {b2} (world_graph.json)')
for sc, ex in EX.items():
    for side, d in ex.items():
        if (sc, d) not in pairs: bad(f'{sc}: a way out to {d} that world_graph.json does not have')
OPP = {'left': 'right', 'right': 'left', 'back': 'bottom', 'bottom': 'back'}
for sc, ex in EX.items():
    for side, d in ex.items():
        if side not in OPP or sc[:2] != d[:2]: continue
        back = EX.get(d, {}).get(OPP[side])
        if back != sc: bad(f'{sc} {side} leads to {d}, but {d} {OPP[side]} leads to {back}')

# ---- 7. counting -------------------------------------------------------------------------------------------------------------
m = re.search(r'\| \*\*All\*\* \| \*\*(\d+)\*\* \| \*\*(\d+) minutes\*\* \|', md)
if not m or int(m.group(1)) != len(book_codes): bad(f'the counting table says {m and m.group(1)}, the book has {len(book_codes)} boxes')
rows = re.findall(r'^\| Sitting \d[^|]*\| (\d+) \| (\d+) minutes \|$', md, re.M)
if m and rows:
    if sum(int(r[0]) for r in rows) != int(m.group(1)): bad('the sittings do not add up to the total')
    if sum(int(r[1]) for r in rows) != int(m.group(2)): bad('the minutes do not add up')
heads = re.findall(r'^## \d+\. (Sitting \d[^(]*)\((\d+) pictures', md, re.M)
for title, k in heads:
    pass

print(f'{len(book_codes)} pictures, {n} visible things in {len(V["screens"])} screens, {len(pairs)} one-way path steps checked')
if fails:
    print('FAIL'); [print(' -', f) for f in fails]; sys.exit(1)
print('PASS')
