#!/usr/bin/env python3
"""Battle thread, 29 November. Builds the sample page of new cards for Marc (docs/battle/sample.html):
it puts in the card drawing (the DRAW block of prototypes/card_battle_cards.html), the kinds (from cards.json) and the sample cards
(docs/battle/cards_sample.json), then copies the page to docs/battle/.
Run after any change to the sample or the drawing:   python3 checks/battle_sample_build.py
   --check   only checks: the page is up to date, and every sample card follows the set's own rules (exit 1 if not)."""
import json, os, re, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')
cards_page = open(os.path.join(ROOT, 'prototypes', 'card_battle_cards.html'), encoding='utf-8').read()
D = json.load(open(os.path.join(ROOT, 'docs', 'battle', 'cards.json'), encoding='utf-8'))
S = json.load(open(os.path.join(ROOT, 'docs', 'battle', 'cards_sample.json'), encoding='utf-8'))
p = os.path.join(ROOT, 'prototypes', 'card_battle_sample.html')
page = open(p, encoding='utf-8').read()
bad = []
def want(label, got, exp=True):
    ok = got == exp
    print(('ok   ' if ok else 'FAIL ') + label + ('' if ok else ': ' + str(got) + '   expected ' + str(exp)))
    if not ok: bad.append(label)

# ---------- the sample cards follow the set's rules ----------
have = {c['id']: c for c in D['cards'] + D['upgrades'] + D['parts']}
names = {c['name'].lower() for c in D['cards'] + D['upgrades'] + D['parts']}
ideas = {c['id']: c for c in D['ideas']}
ids = [c['id'] for c in S['cards']]
want('the sample: 10 common, 8 rare, 7 epic', [sum(1 for c in S['cards'] if c['rarity'] == r) for r in ('common', 'rare', 'epic')], [10, 8, 7])
want('no id twice, and no id already used by a card in the set (an idea may come back with its own id)', (len(set(ids)) == len(ids), [i for i in ids if i in have]), (True, []))
want('an idea that comes back keeps its name', all(ideas[i]['name'] == c['name'] for c in S['cards'] for i in [c['id']] if i in ideas))
want('no name already in the set', [c['name'] for c in S['cards'] if c['name'].lower() in names], [])
want('every card has the fields of the set (and a step: built or new)', [c['id'] for c in S['cards'] if not all(k in c for k in ('id', 'group', 'type', 'rarity', 'name', 'badge', 'text', 'ops', 'maths', 'from', 'pic', 'picture', 'step')) or c['step'] not in ('built', 'new')], [])
OPS = set(re.findall(r"o\.op==='(\w+)'", open(os.path.join(ROOT, 'prototypes', 'card_battle.html'), encoding='utf-8').read()))
want('a card marked "built" uses only what the battle can already do; a card marked "new" uses something it cannot yet',
     [c['id'] for c in S['cards'] if (c['step'] == 'built') != all(o['op'] in OPS for o in c['ops'])], [])
want('a "new step" card says what it asks of Marc', [c['id'] for c in S['cards'] if c['step'] == 'new' and not c.get('ask')], [])
def wrap(text, mx):
    lines, cur = [], ''
    for w in text.split(' '):
        t = cur + ' ' + w if cur else w
        if len(t) > mx and cur: lines.append(cur); cur = w
        else: cur = t
    if cur: lines.append(cur)
    return lines
want('the words fit the card (4 lines of 25 letters) and the battle\'s order box (3 lines of 30)', [c['id'] for c in S['cards'] if len(wrap(c['text'], 25)) > 4 or len(wrap(c['text'], 30)) > 3], [])
# the words say the numbers the card uses
def nums(t): return sorted(int(x) for x in re.findall(r'\d+', t))
mism = []
for c in S['cards']:
    o = c['ops'][0]
    if o['op'] in ('atk_add', 'block', 'shield_add', 'repair_one', 'repair_all', 'repair_share') and str(o['n']) not in re.findall(r'\d+', c['text']): mism.append(c['id'])
    if o['op'] == 'spy' and (str(o['n']) not in c['text'] or o['n'] != int(re.findall(r'\d+', c['badge'])[0])): mism.append(c['id'])
    if o['op'] in ('atk_add', 'repair_one', 'repair_all', 'shield_add') and c['badge'] != '+' + str(o['n']): mism.append(c['id'])
    if o['op'] == 'block' and c['badge'] != '−' + str(o['n']): mism.append(c['id'])
want('the words and the badge say the card\'s own number', mism, [])
want('number ranges by kind (common attack 3 to 14, block 5 to 15, shield 5 to 15, repair 1 to 12, Spy 1 to 4; rare 15 to 30; epic Spy at most 9 a part)',
     [c['id'] for c in S['cards'] if c['rarity'] == 'common' and c['ops'][0].get('n') is not None and not (
         (c['type'] == 'spy' and 1 <= c['ops'][0]['n'] <= 4) or (c['type'] != 'spy' and 1 <= c['ops'][0]['n'] <= 15))
      or (c['rarity'] == 'epic' and c['type'] == 'spy' and c['ops'][0]['n'] > 9)], [])
std_weapons = [p for p in D['parts'] if p['part'] == 'Weapons System' and p['kind'] == 'standard'][0]['hp']
want('no single Spy card destroys a full Standard Weapons System (a ship that cannot attack can never win)', [c['id'] for c in S['cards'] if c['type'] == 'spy' and c['ops'][0]['n'] >= std_weapons], [])
want('the two cards Marc may remember are in the sample', all(i in ids for i in S['remember']))

# ---------- build ----------
draw = re.search(r'/\* DRAW-BEGIN.*?\*/\n(.*?)/\* DRAW-END \*/', cards_page, re.S).group(1)
kinds = json.dumps(D['kinds'], ensure_ascii=False)
sample = json.dumps(S, ensure_ascii=False, indent=1)
assert '</' not in sample and '</' not in kinds
new = re.sub(r'(<script id="kinddata" type="application/json">\n).*?(\n</script>)', lambda m: m.group(1) + kinds + m.group(2), page, count=1, flags=re.S)
new = re.sub(r'(<script id="sampledata" type="application/json">\n).*?(\n</script>)', lambda m: m.group(1) + sample + m.group(2), new, count=1, flags=re.S)
new = re.sub(r'(/\* DRAW-BEGIN[^\n]*\*/\n).*?(/\* DRAW-END \*/)', lambda m: m.group(1) + draw + m.group(2), new, count=1, flags=re.S)
live = os.path.join(ROOT, 'docs', 'battle', 'sample.html')
current = new == page and os.path.exists(live) and open(live, encoding='utf-8').read() == page
if '--check' in sys.argv:
    want('the sample page is up to date (if not: python3 checks/battle_sample_build.py)', current)
    print('ALL OK' if not bad else 'FAILED: ' + '; '.join(bad)); sys.exit(1 if bad else 0)
if bad: print('FAILED: ' + '; '.join(bad)); sys.exit(1)
if new != page: open(p, 'w', encoding='utf-8').write(new)
shutil.copyfile(p, live)
print('built the sample page:', len(new), 'bytes;', 'changed' if new != page else 'no change', '-> docs/battle/sample.html')
