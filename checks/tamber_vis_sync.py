"""Tamber part 1 (version 127): the visible-things list into the game.
Run from the repo root:  python3 -I checks/tamber_vis_sync.py [--write]
Reads design/tamber/tamber_visible_things.json (the Tamber thread's list, 8 December: every thing a child can see in each screen, or read
about in its words, with what it answers to look at, under, behind and in; every line a DRAFT for the story editor) and writes it into
prototypes/kis_station_sketch.html between /* TMVIS: start */ and /* TMVIS: end */ as
  const TMVIS = { tc01: [[id, 'word|word', at, under, behind, in, invite verb or ''], ...], ..., _out: [...], _cave: [...] };
Without --write it only says whether the game's copy is the same as the list (exit 1 if not)."""
import json, sys, re
J = 'design/tamber/tamber_visible_things.json'
G = 'prototypes/kis_station_sketch.html'
def build():
    d = json.load(open(J))
    row = lambda t: [t['id'], '|'.join(t['words']), t['at'], t['under'], t['behind'], t['in'], (t.get('invites') or {}).get('verb', '')]
    out = {k.lower(): [row(t) for t in v['things']] for k, v in d['screens'].items()}
    out['_out'] = [row(t) for t in d['everywhere']['outdoor']['things']]
    out['_cave'] = [row(t) for t in d['everywhere']['cave']['things']]
    return '/* TMVIS: start */\nconst TMVIS = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n/* TMVIS: end */'
if __name__ == '__main__':
    g = open(G).read(); new = build()
    m = re.search(r'/\* TMVIS: start \*/.*?/\* TMVIS: end \*/', g, re.S)
    if not m: raise SystemExit('no TMVIS block in the game')
    if '--write' in sys.argv:
        open(G, 'w').write(g[:m.start()] + new + g[m.end():]); print('written', len(new), 'characters')
    else:
        same = m.group(0) == new; print('the same' if same else 'DIFFERENT: run with --write'); sys.exit(0 if same else 1)
