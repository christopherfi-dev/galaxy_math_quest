#!/usr/bin/env python3
# The ship name list (engines/gmq-world/server/api/shipnames.json) and the server's ship name functions (gmq-world-shipnames.php).
# [Source: Marc, 29 November 2026: ship names from a generator, "a TON of names to choose from"; classmates see "Cadet Mikayla".]
# It checks:
#   1. two lists of 60 different words, letters only, easy lengths; no word in both lists
#   2. no word from the stop list below: titles and names that belong to others (films, series, games, real craft), unkind or rude
#      words, words about bodies, colours that can be read as skin colours, people words
#   3. every pair, as two words and joined, passes the server's own name checks (rude() and rudeName(), read from gmq-world-api.php)
#   4. shipNameFind reads a name in any case and spacing, and refuses a pair from "never" or a pair whose words start alike
#   5. 20,000 offers with 14 names taken: always three names on the list, never a taken one, no word twice in one offer
# Run: python3 checks/server_shipnames_check.py      (PHP must be on this machine)
import json, os, subprocess, sys, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = os.path.join(ROOT, 'engines', 'gmq-world', 'server', 'api')
bad = []
def ok(c, what, extra=None):
    if not c: bad.append(what + ('' if extra is None else ': ' + str(extra)[:300]))

d = json.load(open(os.path.join(API, 'shipnames.json')))
first, second, never = d['first'], d['second'], d['never']
# 1
ok(len(first) == 60 and len(set(first)) == 60, 'sixty different first words', len(set(first)))
ok(len(second) == 60 and len(set(second)) == 60, 'sixty different second words', len(set(second)))
ok(not set(w.lower() for w in first) & set(w.lower() for w in second), 'no word is in both lists')
ok(all(w.isalpha() and w[0].isupper() and 3 <= len(w) <= 10 for w in first + second), 'every word is letters only, with a capital, 3 to 10 letters', [w for w in first + second if not (w.isalpha() and 3 <= len(w) <= 10)])
# 2
STOP = """enterprise voyager discovery galactica serenity firefly thunderbird destroyer trooper ranger jedi sith dalek tardis lightyear andromeda
odyssey interstellar gravity apollo artemis gemini mercury saturn uranus mars venus pluto quest trek wars falcon9 starship rocketeer surfer
death doom blood killer venom skull ghost zombie poison war bomb gun laser sword blade fury rage danger
hot big fat wet butt booty bum gay dumb stupid silly crazy weird ugly sexy naked
black white brown yellow red dark lone rising morning
captain lord king queen prince princess lady sir man woman boy girl baby mommy daddy
mouse rat pig cow beaver hedgehog lynx puma jaguar mustang beetle bumblebee star""".split()
words = [w.lower() for w in first + second]
ok(not [w for w in words if w in STOP], 'no word from the stop list', [w for w in words if w in STOP])
ok(all(len(n.split()) == 2 and n.split()[0] in first and n.split()[1] in second for n in never), 'every name in "never" is made of words on the lists', never)

# 3: the server's own name checks, read from the server file
src = open(os.path.join(API, 'gmq-world-api.php')).read()
a, b = src.index('function rude(string'), src.index('function cleanName(')
tmp = tempfile.mkdtemp()
php3 = os.path.join(tmp, 'pairs.php')
open(php3, 'w').write('<?php\n' + src[a:b] + r'''
$d = json_decode(file_get_contents($argv[1]), true); $bad = []; $n = 0;
foreach ($d['first'] as $x) foreach ($d['second'] as $y) { $n++; foreach (["$x $y", "$x$y"] as $t) if (rude($t, true) || rudeName($t)) $bad[] = $t; }
foreach (array_merge($d['first'], $d['second']) as $w) if (rude($w, true) || rudeName($w)) $bad[] = "word $w";
echo json_encode(['pairs' => $n, 'bad' => $bad]);
''')
r = json.loads(subprocess.run(['php', php3, os.path.join(API, 'shipnames.json')], capture_output=True, text=True, check=True).stdout)
ok(r['pairs'] == 3600 and not r['bad'], 'every one of the 3,600 pairs passes the server\'s name checks, as two words and joined', r['bad'])

# 4 and 5: the server's ship name functions, alone
php45 = os.path.join(tmp, 'offers.php')
open(php45, 'w').write(r'''<?php
require $argv[1];
$out = ['find' => [], 'offers' => 0, 'badoffers' => [], 'valid' => 0];
foreach (['swift comet', 'SWIFTCOMET', '  Swift   Comet ', 'Swift-Comet!', 'Silver Fox', 'Cosmic Cosmos', 'Swift', 'Comet Swift', 'Swift Comets', ''] as $t) $out['find'][$t] = shipNameFind($t);
$l = shipList(); foreach ($l['first'] as $a) foreach ($l['second'] as $b) if (shipPairOk($a, $b)) $out['valid']++;
$taken = ['Swift Falcon', 'Kind Fox', 'Calm Moon', 'Wise Owl', 'Glad Lark', 'Keen Hawk', 'Quick Wren', 'Proud Lion', 'Warm Halo', 'Bold Heron', 'Lucky Otter', 'Merry Finch', 'Brave Comet', 'Golden Nova'];
$tl = array_map('strtolower', $taken);
for ($i = 0; $i < 20000; $i++) { $o = shipNameOffer($taken); $out['offers']++; $w = [];
    foreach ($o as $n) { $p = explode(' ', $n); $w[] = $p[0]; $w[] = $p[1]; }
    if (count($o) !== 3 || count(array_unique($w)) !== 6 || array_filter($o, function ($n) use ($tl) { return shipNameFind($n) !== $n || in_array(strtolower($n), $tl, true); })) $out['badoffers'][] = $o;
    if (count($out['badoffers']) > 5) break; }
echo json_encode($out);
''')
r = json.loads(subprocess.run(['php', php45, os.path.join(API, 'gmq-world-shipnames.php')], capture_output=True, text=True, check=True).stdout)
f = r['find']
ok(f['swift comet'] == f['SWIFTCOMET'] == f['  Swift   Comet '] == f['Swift-Comet!'] == 'Swift Comet', 'a name on the list is found in any case and spacing', f)
ok(f['Silver Fox'] is None and f['Cosmic Cosmos'] is None, 'a pair from "never", or with two words that start alike, is not a ship name', f)
ok(f['Swift'] is None and f['Comet Swift'] is None and f['Swift Comets'] is None and f[''] is None, 'half a name, the words the wrong way round, or a longer word is not a ship name', f)
ok(r['valid'] == 3600 - len(never) - sum(1 for x in first for y in second if x[:4].lower() == y[:4].lower()), 'the count of names adds up', r['valid'])
ok(r['offers'] == 20000 and not r['badoffers'], '20,000 offers: always three names on the list, none taken, no word twice', r['badoffers'][:3])

print(f"  ship names on the list: {r['valid']} (60 x 60, less {len(never)} in \"never\" and the pairs whose words start alike)")
for t in bad: print('  PROBLEM', t)
print('RESULT:', 'PASS' if not bad else 'FAIL'); sys.exit(1 if bad else 0)
