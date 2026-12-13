"""[126] Painted Chronosia's visible things into the game: design/chronosia/chronosia_visible_things.json -> CVIS in the game file.
Run from the repo root:  python3 -I checks/chronosia_vis_sync.py [--write]   (no --write: checks the game's copy is the list's, exit 1 if not)
CVIS = { room: [[id, 'word|word', spot or '', at, under, behind, in, (alt: { flag, at?, under?, behind?, in?, only? })]; only: 'day' or 'evening', the thing is there only then [129.6, brought in at 147.6], ...] }: what a typed look at, under, behind or in answers on that screen,
and what a tap on a thing that is not one of the screen's taps says. Every line is a DRAFT for the main thread (the list's own rule).
[147.2] A thing's evening state (states.evening) comes in as an alt line with the flag evening, unless it has its own alt."""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'design', 'chronosia', 'chronosia_visible_things.json'); GAME = os.path.join(ROOT, 'prototypes', 'kis_station_sketch.html')
A, Z = '/* CVIS: start */', '/* CVIS: end */'
def made():
    d = json.load(open(SRC))['screens']
    out = {r: [[t['id'], '|'.join(w.lower() for w in t['words']), t.get('spot') or '', t['at'], t['under'], t['behind'], t['in']] + (lambda alt: [alt] if alt else [])(dict((t.get('alt') or ({'flag': 'evening', 'at': t['states']['evening']} if (t.get('states') or {}).get('evening') else {})), **({'only': t['only']} if t.get('only') in ('day', 'evening') else {}))) for t in v['things']] for r, v in d.items()}
    carry = {r: {t['id']: t['carry'] for t in v['things'] if t.get('carry') in ('far', 'big', 'carry', 'gap')} for r, v in d.items()}      # [150] how a thing may be taken (fixed: left out)
    return A + '\nconst CVIS = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\nconst CVCARRY = ' + json.dumps(carry, ensure_ascii=False, separators=(',', ':')) + ';\n' + Z
def main():
    g = open(GAME).read(); want = made()
    if A in g: a = g.index(A); z = g.index(Z) + len(Z); have = g[a:z]
    else: a = z = g.index('/* CHRONO PAINTED: start'); have = None
    if '--write' in sys.argv:
        g = g[:a] + want + ('\n' if have is None else '') + g[z:]; open(GAME, 'w').write(g); print('written: CVIS,', len(want) // 1024, 'KB'); return 0
    same = have == want; print('The game\'s CVIS is the visible-things list:', 'yes' if same else 'NO'); print('RESULT:', 'PASS' if same else 'FAIL'); return 0 if same else 1
if __name__ == '__main__': sys.exit(main())
