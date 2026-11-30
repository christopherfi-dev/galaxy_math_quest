"""Check the next Gemini batches file against its sources (painted rooms thread, 30 November 2026).
Run from the repo root:  python3 -I checks/rooms_gemini_next_test.py
- every cadet box is box A, B or C of the Cadet Alive note word for word, plus only the flags sentence;
- cadets 2 to 8, each with boxes A, B and C: 21, each once, all A first, then B, then C;
- each step attaches that cadet's own sheet (by its place in C1) and the file exists; the save name matches the box;
- the props boxes are blank-paper magenta sheets and use the sheet rules."""
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import rooms_gemini_next as G

fails = 0
def ok(c, m):
    global fails
    print(('PASS ' if c else 'FAIL ') + m); fails += 0 if c else 1

t = open(G.OUT).read(); src = G.boxes()
steps = re.findall(r'<!-- step (\d+); cadet (\d); box ([ABC]); attach (\S+); save (\S+) -->\n```\n(.*?)\n```', t, re.S)
ok(len(steps) == 21, '21 cadet steps (%d)' % len(steps))
ok([k for _, _, k, _, _, _ in steps] == ['A'] * 7 + ['B'] * 7 + ['C'] * 7, 'all the A boxes first, then B, then C')
ok(sorted((int(n), k) for _, n, k, _, _, _ in steps) == sorted((n, k) for n in range(2, 9) for k in 'ABC'), 'cadets 2 to 8, each with A, B and C, each once')
ok([int(s[0]) for s in steps] == list(range(1, 22)), 'steps numbered 1 to 21 in order')
C1 = {2: 'CV2', 3: 'CV3', 4: 'CV3_first_C1place4', 5: 'CV4', 6: 'CV6', 7: 'CV7', 8: 'CV8'}   # the README's table (batch3): C1 place -> sheet
bad = []
for st, n, k, att, save, body in steps:
    n = int(n)
    if body != src[k].replace(' No shadows on the background.', ' ' + G.FLAGS + ' No shadows on the background.'): bad.append('step %s: box differs from source box %s' % (st, k))
    if G.FLAGS not in body: bad.append('step %s: no flags sentence' % st)
    if att != '%s_for_gemini_cadet_%d.png' % (C1[n], n): bad.append('step %s: attach %s' % (st, att))
    if not os.path.exists('proposals/pictures_stardust_2026-11-28/batch3/' + att): bad.append('step %s: %s missing' % (st, att))
    if save != 'CW%d-%s' % (n, {'A': 'R', 'B': 'F', 'C': 'B'}[k]): bad.append('step %s: save %s' % (st, save))
    head = re.search(r'### Step %s\. Cadet (\d), box ([ABC])\n\n\*\*Attach:\*\* `([^`]+)`\.  \*\*Save as:\*\* `([^`]+)\.png`' % st, t)
    if not head or (int(head.group(1)), head.group(2), head.group(3), head.group(4)) != (n, k, att, save): bad.append('step %s: the words above the box disagree with it' % st)
ok(not bad, 'every cadet box matches its source, attachment and name' + (': ' + '; '.join(bad) if bad else ''))
rows = re.findall(r'^\| (\d) \| [^|]+ \| `([^`]+)` \|$', t, re.M)
ok(sorted((int(n), f) for n, f in rows) == sorted((n, '%s_for_gemini_cadet_%d.png' % (C1[n], n)) for n in C1), 'the table of files gives each cadet its own sheet')
props = re.findall(r'<!-- step \d+; props (C\d+) -->\n```\n(.*?)\n```', t, re.S)
ok([p[0] for p in props] == ['C8', 'C9'], 'two props sheets, C8 and C9')
ok(all(b.endswith(G.SHEET_RULES) and 'magenta' in b for _, b in props), 'each props box is a magenta sheet with the sheet rules')
ok(all('blank' in b for _, b in props), 'paper in the props boxes is blank (the game writes)')
ok(len(re.findall(r'^```$', t, re.M)) == 2 * (21 + 2), 'no other grey boxes in the file')
print('\n%d FAILED' % fails if fails else '\nALL PASSED'); sys.exit(1 if fails else 0)
