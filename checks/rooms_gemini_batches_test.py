"""Check the Gemini batches document against the two prompt books (painted rooms thread, 29 November 2026).
Run from the repo root:  python3 -I checks/rooms_gemini_batches_test.py
It does not use the generator. It reads the three .md files as Marc has them, and proves:
  1. every picture's words in a batch box, or a single box, are exactly one box of its own prompt book,
     under that code's own header (CV2 to CV8: the CV box with only the cadet's number changed);
  2. every picture still to make is there exactly once: the Chronosia book's 42, and Stardust's 23 (book 6d);
  3. a batch holds only pictures with the same attachments (Chronosia: read from the book's own headers),
     at most 7, and never a redo, a lit copy or an evening copy;
  4. every evening copy comes after its daytime picture; every lit copy after its dark redo;
  5. the only words not from a book are the batch request line and KX7, the proposed sheet."""
import re, sys

BAT = open('proposals/GMQ_Gemini_Batches_v1_2026-11-29.md').read()
BOOK = {'chronosia': open('proposals/GMQ_Chronosia_Prompts_v1_2026-11-29.md').read(),
        'stardust': open('proposals/GMQ_Stardust_Prompts_v1_2026-11-28.md').read()}
fails = []
def bad(m): fails.append(m)

def book_boxes(md):
    """(the text between this box and the previous one, the box) for every box."""
    parts = md.split('```\n')
    out = []
    # parts: text, box, text, box, ... (a box's text ends with '\n' before the closing fence)
    for k in range(1, len(parts), 2):
        out.append((parts[k - 1], parts[k].rstrip('\n')))
    return out
BB = {b: book_boxes(md) for b, md in BOOK.items()}

def header_ok(book, code, before):
    """Is this box under the header of this code? `before` is the text just above the box."""
    last = [l for l in before.strip().split('\n') if l.strip()]
    h = '\n'.join(last[-3:])
    if book == 'chronosia':
        base = code[:3]
        if f'**{base} ' not in h: return False
        if code.endswith('e'): return ', evening.**' in h
        if code.endswith('r'): return 'try again' in h
        return ', evening.**' not in h and 'try again' not in h
    want = {'R05r': '**R05 Greenhouse, dark**', 'R13r': '**R13 Sick Bay, dark**', 'R05l': '**The Lit line**',
            'R13l': '**The Lit line**', 'R08l': '**The Lit line**', 'R01l': '**R01 Observatory, lit, door open**',
            'R02l': '**R02 Listening Room, lit, door open**', 'R14l': '**R14 Food Storage, lit, door open**',
            'C4b': '**C4b The Supply Chief', 'R15x': 'Then R15x'}.get(code) or ('**CV1 to CV8.' if code.startswith('CV') else f'**{code}.')
    return want in h

def find(book, code, text):
    t = text
    if code.startswith('CV'):
        k = code[2:]
        if f'cadet number {k} from' not in t: return False
        t = t.replace(f'cadet number {k} from', 'cadet number 1 from', 1)
    return any(box == t and header_ok(book, code, before) for before, box in BB[book])

# the attachments of a Chronosia code, from the book's header line
def chrono_attach(code):
    for before, box in BB['chronosia']:
        if header_ok('chronosia', code, before):
            h = [l for l in before.strip().split('\n') if l.startswith('**')][-1]
            return re.search(r'Attach (.+?)\. Save as', h).group(1)
    return None

steps = re.findall(r'<!-- step (\d+); book: (\w+); codes: ([^>]+?) -->\n```\n(.*?)\n```', BAT, re.S)
seen, order = [], []
for num, book, codes, text in steps:
    codes = codes.split()
    if len(codes) == 1:
        pieces = [(codes[0], text)]
    else:
        head, *rest = re.split(r'\n\nPicture \d+ of \d+ \((\w+)\):\n', text)
        if not head.startswith(f'Please make {len(codes)} separate pictures'): bad(f'step {num}: request line')
        pieces = list(zip(rest[0::2], rest[1::2]))
        if [c for c, _ in pieces] != codes: bad(f'step {num}: codes in the box {[c for c,_ in pieces]} != {codes}')
        if len(codes) > 7: bad(f'step {num}: {len(codes)} pictures')
        for c in codes:
            if c[-1] in 'rel' and c[0] in 'KR': bad(f'step {num}: {c} depends on another picture, but is in a batch')
        if book == 'chronosia':
            atts = {chrono_attach(c) for c in codes}
            if len(atts) != 1: bad(f'step {num}: attachments differ {atts}')
            kinds = {('sheet' if 'magenta background' in t else 'scene') for _, t in pieces}
            if len(kinds) != 1: bad(f'step {num}: sheets and scenes mixed')
    for c, t in pieces:
        if c == 'KX7':
            if not t.endswith('Spread out and not touching. No shadows on the background. No text, letters or numbers.'): bad('KX7 style')
        elif not find(book, c, t):
            bad(f'step {num}: {c} is not word for word its box in the {book} book')
        seen.append(c); order.append(c)

# 2. every picture once
import collections
dup = [c for c, n in collections.Counter(seen).items() if n > 1]
if dup: bad(f'twice: {dup}')
sit = re.findall(r'## \d\. Sitting \d[^\n]*\((\d+) pictures\)', BOOK['chronosia'])
want_c = set()
for before, box in BB['chronosia']:
    h = [l for l in before.strip().split('\n') if l.startswith('**K')]
    if not h: continue
    m = re.match(r'\*\*(K[A-Z]\d)', h[-1]); base = m.group(1)
    want_c.add(base + ('e' if ', evening.**' in h[-1] else 'r' if 'try again' in h[-1] else ''))
got_c = {c for c in seen if c[0] == 'K' and c != 'KX7'}
if got_c != want_c: bad(f'Chronosia: missing {sorted(want_c - got_c)}, extra {sorted(got_c - want_c)}')
if len(want_c) != sum(map(int, sit)): bad(f'Chronosia book: {len(want_c)} boxes, sittings say {sum(map(int, sit))}')
want_s = {f'CV{k}' for k in range(1, 9)} | {'C3b', 'C5', 'C6', 'C7', 'D3x', 'R15x'} | {'R05r', 'R05l', 'R13r', 'R13l', 'R08l', 'R01l', 'R02l', 'R14l', 'C4b'}
got_s = {c for c in seen if c[0] != 'K'}
if got_s != want_s: bad(f'Stardust: missing {sorted(want_s - got_s)}, extra {sorted(got_s - want_s)}')
if '14 pictures' not in BOOK['stardust'] or '23 pictures' not in BOOK['stardust']: bad('Stardust book no longer says 14 and 23')

# 4. order
for c in order:
    if c.endswith('e') and c[0] == 'K':
        day = c[:-1]
        if day in ('KD2',): continue  # CT1, made already
        if day == 'KB2':
            if 'KB2r' in order and order.index('KB2r') > order.index(c): bad('KB2e before KB2r')
            continue
        if day not in order or order.index(day) > order.index(c): bad(f'{c} before its daytime picture')
for lit, dark in (('R05l', 'R05r'), ('R13l', 'R13r')):
    if order.index(lit) != order.index(dark) + 1: bad(f'{lit} not straight after {dark}')
if order[0] != 'KD3r': bad('KD3 is not first')
if any(c[0] != 'K' for c in order[:len(got_c) + 1]): bad('Stardust before the end of Chronosia')

# 6. the table's total
m = re.search(r'\| \*\*All\*\* \| \*\*(\d+) pictures\*\* in (\d+) messages', BAT)
if not m or int(m.group(1)) != len(seen) or int(m.group(2)) != len(steps): bad('the table total')

print(f'{len(steps)} messages, {len(seen)} pictures: Chronosia {len(got_c)} (+KX7), Stardust {len(got_s)}')
if fails:
    print('FAIL'); [print(' -', f) for f in fails]; sys.exit(1)
print('PASS: every box is word for word its prompt book box; every picture once; batches share attachments; order kept')
