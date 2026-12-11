#!/usr/bin/env python3
"""Card set draft v3 (11 December, the battles-end builder). [Proposal] Nothing here is in cards.json or the game.
Writes proposals/GMQ_Card_Set_Draft_v3_2026-12-11.csv and proposals/GMQ_Card_Set_Draft_v3_cards.json (the draft cards, for the measure and the check).
The words on each card are made from its numbers with the same sentences today's cards use, so words and numbers cannot disagree.
Run: python3 proposals/GMQ_Card_Set_Draft_v3_build.py"""
import csv, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TODAY = json.load(open(os.path.join(HERE, '..', 'docs', 'battle', 'cards.json'), encoding='utf-8'))
SAME = {}   # what today's card does, by its ops: for twins
for c in TODAY['cards']: SAME.setdefault((json.dumps(c['ops'], sort_keys=True), c['rarity']), c)

def one(o):   # (badge, words, maths) for one op
    op, n = o['op'], o.get('n')
    if op == 'atk_add': return '+%d' % n, 'Add %d to your attack this round.' % n, 'AP + %d' % n
    if op == 'atk_per_part': return '%d×' % n, 'Count your working parts. Add %d for each one.' % n, '%d x your working parts, then AP + that' % n
    if op == 'block': return '−%d' % n, 'Block %d of the attack on you. A broken shield comes back with %d HP.' % (n, n), 'their attack - %d' % n
    if op == 'block_per_card': return '%d×' % n, 'Block %d for each other card in your hand. A broken shield comes back with that many HP.' % n, '%d x the cards left in your hand, then their attack - that' % n
    if op == 'block_dodge': c = next(x for x in TODAY['cards'] if x['id'] == 'D11'); return c['badge'], c['text'], c['maths']
    if op == 'shield_add': return '+%d' % n, 'Add %d HP to your Main Shield. A broken shield comes back.' % n, 'shield + %d' % n
    if op == 'shield_per_card': c = next(x for x in TODAY['cards'] if x['id'] == 'R06'); return c['badge'], c['text'], c['maths']
    if op == 'repair_one': return '+%d' % n, 'Repair %d HP on one of your working parts.' % n, 'part HP + %d' % n
    if op == 'repair_all': return '+%d' % n, 'Repair %d HP on every one of your working parts.' % n, 'each part HP + %d' % n
    if op == 'repair_share': c = next(x for x in TODAY['cards'] if x['id'] == 'R21'); return c['badge'], c['text'], c['maths']
    if op == 'move_hp': c = next(x for x in TODAY['cards'] if x['id'] == 'R22'); return c['badge'], c['text'], c['maths']
    if op == 'revive_all': return '+%d' % n, 'Bring back every lost part. Each one returns with %d HP.' % n, "none: each lost part's HP becomes %d" % n
    if op == 'spy':
        k = o['parts']
        if k == 1: return '%d' % n, 'Spy! %d damage to one enemy part. You choose it.' % n, 'their part HP - %d' % n
        if k == 5: return '%d×5' % n, 'Spy! %d damage to every enemy part.' % n, 'every part HP - %d' % n
        words = {2: 'two', 3: 'three', 4: 'four'}[k]
        return ('%d+%d' % (n, n) if k == 2 else '%d×%d' % (n, k)), 'Spy! %d damage to each of %s enemy parts. You choose them.' % (n, words), '%s parts, each HP - %d' % (words, n)
    raise ValueError(op)

def two(a, b):   # a two-thing rare, in the sentences today's two-thing cards use (A10, A25, A26, D08, D25, D26)
    s = []
    for o in (a, b):
        op, n = o['op'], o['n']
        s.append({'atk_add': 'Add %d to your attack.' % n, 'block': 'Block %d. A broken shield comes back with %d HP.' % (n, n),
                  'shield_add': 'Main Shield +%d. A broken shield comes back.' % n, 'repair_one': 'Repair %d HP on one working part.' % n,
                  'repair_all': 'Repair %d HP on every working part.' % n}[op])
    m = {'atk_add': 'AP + %d', 'block': 'their attack - %d', 'shield_add': 'shield + %d', 'repair_one': 'one part + %d', 'repair_all': 'each part + %d'}
    badge = one(a)[0]
    return badge, ' '.join(s), (m[a['op']] % a['n']) + ', and ' + (m[b['op']] % b['n'])

A = lambda n: {'op': 'atk_add', 'n': n}; BL = lambda n: {'op': 'block', 'n': n}; SH = lambda n: {'op': 'shield_add', 'n': n}
R1 = lambda n: {'op': 'repair_one', 'n': n}; RA = lambda n: {'op': 'repair_all', 'n': n}; SPY = lambda n, k: {'op': 'spy', 'n': n, 'parts': k}

# (name, type, rarity, ops, picture words, where it comes from)
S29 = 'the sample of 29 November'
DRAFT = [
  # ---- COMMONS: attack (14 twins: the number rule allows no new common attack) ----
  ('Pocket Rocket', 'attack', 'common', [A(12)], 'a rocket small enough for a pocket, with a big bang', 'new'),
  ('Comet Flick', 'attack', 'common', [A(8)], 'a finger flicking a comet', 'new'),
  ('Sparkle Dart', 'attack', 'common', [A(6)], 'a dart trailing sparkles', 'new'),
  ('Rocket Hiccup', 'attack', 'common', [A(7)], 'a rocket that hiccups out a spark', S29),
  ('Asteroid Tap', 'attack', 'common', [A(8)], 'a small asteroid tapping a ship', 'new'),
  ('Starling Swoop', 'attack', 'common', [A(9)], 'a bird-shaped ship diving fast', S29),
  ('Ten-Ray Flash', 'attack', 'common', [A(10)], 'ten thin rays in a fan', 'new'),
  ('Gravity Kick', 'attack', 'common', [A(10)], 'a boot kicking a little moon', 'new'),
  ('Moon Marble', 'attack', 'common', [A(11)], 'a moon rolled like a marble', S29),
  ('Midnight Bolt', 'attack', 'common', [A(12)], 'a bolt shaped like a clock hand at 12', 'new'),
  ('Lucky Thirteen', 'attack', 'common', [A(13)], 'a beam with 13 stars on it', 'new'),
  ('Fourteen Flares', 'attack', 'common', [A(14)], 'two rows of seven bright flares', 'new'),
  ('Nebula Punch', 'attack', 'common', [A(11)], 'a cloud of gas shaped like a fist', 'new'),
  ('Full-Crew Fire', 'attack', 'common', [{'op': 'atk_per_part', 'n': 2}], 'every part of a ship firing one dot', 'new'),
  # ---- COMMONS: block (1 new number, 11 twins) ----
  ('Bubble Wall', 'defence', 'common', [BL(7)], 'a wall of soap bubbles', S29),
  ('Pillow Planet', 'defence', 'common', [BL(6)], 'a soft planet like a pillow', S29 + ' (was block 5)'),
  ('Crater Wall', 'defence', 'common', [BL(8)], 'the rim of a crater, standing up', 'new'),
  ('Fog Bank', 'defence', 'common', [BL(9)], 'a thick grey fog', 'new'),
  ('Ten-Brick Barrier', 'defence', 'common', [BL(10)], 'a wall of ten bricks', 'new'),
  ('Rubber Moon', 'defence', 'common', [BL(10)], 'a bouncy moon', 'new'),
  ('Comet Catcher', 'defence', 'common', [BL(11)], 'a net catching a comet', 'new'),
  ('Twelve-Plate Guard', 'defence', 'common', [BL(12)], 'twelve metal plates in a ring', 'new'),
  ('Star Mesh', 'defence', 'common', [BL(13)], 'a net woven from starlight', 'new'),
  ('Fortnight Fort', 'defence', 'common', [BL(14)], 'a small fort with 14 flags (two weeks)', 'new'),
  ('Quarter-Hour Wall', 'defence', 'common', [BL(15)], 'a wall with a clock showing a quarter hour', 'new'),
  ('Deck Barricade', 'defence', 'common', [{'op': 'block_per_card', 'n': 3}], 'cards stacked into a barricade', 'new'),
  ('Meteor Umbrella', 'defence', 'common', [BL(12)], 'an umbrella with meteors bouncing off it', 'new'),
  # ---- COMMONS: Main Shield (4 new numbers, 6 twins) ----
  ('Puff Cloud', 'defence', 'common', [SH(9)], 'a puffy cloud round a shield', S29 + ' (was shield 5)'),
  ('Silver Skin', 'defence', 'common', [SH(11)], 'a shield with a shiny silver skin', 'new'),
  ('Polar Glow', 'defence', 'common', [SH(13)], 'a shield glowing like polar lights', 'new'),
  ('Mist Dome', 'defence', 'common', [SH(14)], 'a dome of soft mist', 'new'),
  ('Bubble Bloom', 'defence', 'common', [SH(8)], 'bubbles opening like a flower', 'new'),
  ('Sky Blanket', 'defence', 'common', [SH(10)], 'a blanket of sky over a ship', 'new'),
  ('Moonbeam Layer', 'defence', 'common', [SH(10)], 'a layer of moonbeams on a shield', 'new'),
  ('Starlight Coat', 'defence', 'common', [SH(12)], 'a coat of starlight', 'new'),
  ('Orbit Ring', 'defence', 'common', [SH(15)], 'a ring circling a ship', 'new'),
  ('Card Canopy', 'defence', 'common', [{'op': 'shield_per_card', 'n': 3}], 'cards spread like an umbrella', 'new'),
  # ---- COMMONS: repair (1 new number, 12 twins) ----
  ('Sticky Stars', 'repair', 'common', [R1(11)], 'star stickers on a dent', S29 + ' (was repair 4)'),
  ('Space Glue', 'repair', 'common', [R1(9)], 'a tube of glue', 'new'),
  ('Oil Drop', 'repair', 'common', [R1(8)], 'one drop of oil on a gear', 'new'),
  ('Nut and Bolt', 'repair', 'common', [R1(7)], 'a nut and a bolt', 'new'),
  ('Mending Moth', 'repair', 'common', [R1(8)], 'a moth with a needle', 'new'),
  ('Spanner Sprite', 'repair', 'common', [R1(9)], 'a tiny helper riding a spanner', 'new'),
  ('Rivet Robot', 'repair', 'common', [R1(10)], 'a robot with a rivet gun', 'new'),
  ('Welding Worm', 'repair', 'common', [R1(10)], 'a glowing worm welding a seam', 'new'),
  ('Screw Dozen', 'repair', 'common', [R1(12)], 'twelve screws in a box', 'new'),
  ('Fix-It Fireflies', 'repair', 'common', [RA(2)], 'fireflies landing on every part', S29 + ' (was 1 on every part)'),
  ('Nanite Mist', 'repair', 'common', [RA(3)], 'a mist of tiny robots', 'new'),
  ('Shared Spanner', 'repair', 'common', [{'op': 'repair_share', 'n': 10}], 'one spanner passed between hands', 'new'),
  ('Tool Swarm', 'repair', 'common', [RA(2)], 'a swarm of tiny tools', 'new'),
  # ---- COMMONS: Spy (1 new, 4 twins) ----
  ('Mosquito Cloud', 'spy', 'common', [SPY(1, 4)], 'four tiny mosquitoes', S29 + ' (Space Mosquito, was 2 on one part)'),
  ('Pocket Probe', 'spy', 'common', [SPY(3, 1)], 'a probe small enough for a pocket', 'new'),
  ('Static Bug', 'spy', 'common', [SPY(4, 1)], 'a bug crackling with static', 'new'),
  ('Dust Gnats', 'spy', 'common', [SPY(1, 3)], 'three specks of dust with wings', 'new'),
  ('Twin Gnats', 'spy', 'common', [SPY(2, 2)], 'two gnats side by side', 'new'),
  # ---- RARES: one thing (16) ----
  ('Seventeen Stars', 'attack', 'rare', [A(17)], 'a beam made of 17 stars', 'new'),
  ('Supernova Sneeze', 'attack', 'rare', [A(19)], 'a star sneezing out a blast', S29),
  ('Three-Week Blast', 'attack', 'rare', [A(21)], 'a calendar of three weeks, blasting', 'new'),
  ('Comet Cannonball', 'attack', 'rare', [A(22)], 'a comet fired from a cannon', S29),
  ('Prime Thunder', 'attack', 'rare', [A(23)], 'a thunderbolt with 23 on it', 'new'),
  ('Thirteen Doubled', 'attack', 'rare', [A(26)], 'two beams of 13 side by side', 'new'),
  ('Four-Week Flare', 'attack', 'rare', [A(28)], 'four rows of seven flares', 'new'),
  ('Comet Ice Shelf', 'defence', 'rare', [BL(19)], 'a shelf of comet ice', 'new'),
  ('Double-Eleven Wall', 'defence', 'rare', [BL(22)], 'two walls of 11 bricks', 'new'),
  ('Iceberg Wall', 'defence', 'rare', [BL(24)], 'a huge iceberg', S29),
  ('Triple-Nine Wall', 'defence', 'rare', [BL(27)], 'three walls of nine bricks', 'new'),
  ('Aurora Curtain', 'defence', 'rare', [SH(22)], 'a curtain of green and pink light', S29 + ' (was shield 18)'),
  ('Two-Dozen Dome', 'defence', 'rare', [SH(24)], 'a dome made of 24 panels', 'new'),
  ('Moonlit Dome', 'defence', 'rare', [SH(28)], 'a dome shining under a full moon', 'new'),
  ('Shadow Sparrows', 'spy', 'rare', [SPY(2, 4)], 'four dark little birds', S29 + ' (was 5 on two parts)'),
  ('Silent Comet', 'spy', 'rare', [SPY(8, 1)], 'a dark comet with no tail', 'new'),
  # ---- RARES: two things (14), each half no bigger than a common ----
  ('Parry Eight', 'attack', 'rare', [A(8), BL(8)], 'a ship firing and blocking at once', 'new'),
  ('Strike and Shelter', 'attack', 'rare', [A(12), BL(6)], 'a ship firing from behind a rock', 'new'),
  ('Zap and Patch', 'attack', 'rare', [A(15), R1(5)], 'a zap and a sticking plaster', S29 + ' (was repair 3)'),
  ('Blast and Bandage', 'attack', 'rare', [A(12), R1(6)], 'a blast with a bandage beside it', 'new'),
  ('Lucky Sevens', 'attack', 'rare', [A(7), R1(7)], 'two sevens: one a beam, one a heart', 'new'),
  ('Crew Cheer', 'attack', 'rare', [A(10), RA(2)], 'a crew cheering, small hearts round them', 'new'),
  ('Fleet Song', 'attack', 'rare', [A(6), RA(3)], 'ships singing, with music notes and hearts', 'new'),
  ('Shoot and Shine', 'defence', 'rare', [SH(10), A(10)], 'a ship firing while its shield shines', 'new'),
  ('Dome and Dart', 'defence', 'rare', [SH(15), A(5)], 'a dart flying out of a dome', 'new'),
  ('Brace and Mend', 'defence', 'rare', [BL(10), R1(10)], 'a wall with a wrench leaning on it', 'new'),
  ('Wall and Wrench', 'defence', 'rare', [BL(12), R1(6)], 'a wall and a wrench', 'new'),
  ('Huddle Up', 'defence', 'rare', [BL(6), RA(3)], 'parts huddled behind a wall', 'new'),
  ('Dome Doctor', 'defence', 'rare', [SH(12), R1(6)], 'a doctor fixing a dome', 'new'),
  ('Glow and Grow', 'defence', 'rare', [SH(10), RA(2)], 'a glowing shield with sprouting hearts', 'new'),
  # ---- EPICS within today's rules (the set check passes them) ----
  ('Meteor Shower', 'spy', 'epic', [SPY(5, 4)], 'four meteors falling at once', 'new'),
  # ---- EPICS that need no new step, but need Marc to OK a set rule (an epic may use a common op at a size no common or rare reaches) ----
  ('Quantum Overload', 'attack', 'epic', [A(80)], 'a cannon glowing white-hot', S29 + "; Marc's 2023 epic"),
  ('Black Hole Blast', 'attack', 'epic', [A(50)], 'a blast pulled out of a black hole', "Marc's 2023 Black Hole Bomb, without the card throw"),
  ('Galaxy Grater', 'spy', 'epic', [SPY(8, 3)], 'a spinning galaxy with grater teeth', "Marc's 2023 epic (10 on three parts); the sample's 9 on three, now 8"),
  ('Auto-Repair System', 'repair', 'epic', [RA(15)], 'robot arms fixing every part', S29 + "; Marc's 2023 epic"),
  ('Cosmic Barrier', 'defence', 'epic', [SH(40)], 'a huge shield of stars', "Marc's 2023 epic"),
  ('Subtraction Sovereign', 'defence', 'epic', [BL(50)], 'a crown with a minus sign on it', "Marc's 2023 epic"),
  ('Starburst Swarm', 'spy', 'epic', [SPY(6, 5)], 'a star bursting into five sparks', 'the plan of 29 November (Supernova: 6 on every part)'),
]
PREFIX = {'attack': 'A', 'defence': 'D', 'repair': 'R', 'spy': 'S'}
used = {c['id'] for k in ('cards', 'parts', 'upgrades', 'ideas') for c in TODAY[k]}
nxt = {}
for p in PREFIX.values(): nxt[p] = max(int(i[1:]) for i in used if i[0] == p and i[1:].isdigit()) + 1
RULE_OK = {'Quantum Overload', 'Black Hole Blast', 'Galaxy Grater', 'Auto-Repair System', 'Cosmic Barrier', 'Subtraction Sovereign', 'Starburst Swarm'}
NEED = {'atk_add': 'Weapons', 'block': 'Shield Generator', 'shield_add': 'Shield Generator', 'repair_one': 'Power Module', 'repair_all': 'Power Module'}   # as today's two-job cards (A10, D08 ...)
out = []
for name, typ, rar, ops, pic, frm in DRAFT:
    p = PREFIX[typ]; cid = '%s%d' % (p, nxt[p]); nxt[p] += 1
    badge, text, maths = one(ops[0]) if len(ops) == 1 else two(ops[0], ops[1])
    twin = SAME.get((json.dumps(ops, sort_keys=True), rar))
    status = 'needs a set rule (Marc)' if name in RULE_OK else ('twin of %s %s' % (twin['id'], twin['name']) if twin else 'new effect')
    out.append({'id': cid, 'group': 'battle card', 'type': typ, 'rarity': rar, 'name': name, 'badge': badge, 'text': text, 'ops': ops, 'maths': maths,
                'from': 'draft v3, 11 December: ' + frm, 'pic': name.lower().replace(' ', '-').replace("'", ''), 'picture': pic, 'status': status})
    if len(ops) == 2: out[-1]['needs'] = 'Needs %s and %s' % (NEED[ops[0]['op']], NEED[ops[1]['op']])
json.dump(out, open(os.path.join(HERE, 'GMQ_Card_Set_Draft_v3_cards.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
with open(os.path.join(HERE, 'GMQ_Card_Set_Draft_v3_2026-12-11.csv'), 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f); w.writerow(['id', 'name', 'type', 'rarity', 'badge', 'words on the card', 'ops', 'what the child works out', 'needs (two jobs)', 'picture words', 'status', 'where it comes from'])
    for c in out: w.writerow([c['id'], c['name'], c['type'], c['rarity'], c['badge'], c['text'], json.dumps(c['ops']), c['maths'], c.get('needs', ''), c['picture'], c['status'], c['from']])
from collections import Counter
print(len(out), Counter(c['rarity'] for c in out), Counter(c['status'].split(' ')[0] for c in out))
