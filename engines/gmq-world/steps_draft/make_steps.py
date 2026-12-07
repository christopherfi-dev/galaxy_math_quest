#!/usr/bin/env python3
"""Write the 124.21 server steps (md, txt, html) from the draft md and the old html.
usage: make_steps.py REPO COMMIT SHA CARDS DATE   (writes into REPO/docs/teacher)"""
import sys, re, html, os
repo, commit, sha, cards, date = sys.argv[1:6]
here = os.path.dirname(os.path.abspath(__file__))
md = open(os.path.join(here, 'Server_Update_Steps_124.21.md')).read()
for k, v in (('{{COMMIT}}', commit), ('{{SHA}}', sha), ('{{CARDS}}', cards), ('{{DATE}}', date)):
    md = md.replace(k, v)
assert '{{' not in md
T = os.path.join(repo, 'docs/teacher')
open(os.path.join(T, 'Server_Update_Steps_124.21.md'), 'w').write(md)
# the txt: the md without the page link line and with the plain title
txt = md.replace('# Server update', 'Server update', 1)
txt = re.sub(r'\nThe page with Copy buttons: [^\n]*\n', '\n', txt, count=1)
txt = txt.replace('**', '')
open(os.path.join(T, 'server-update.txt'), 'w').write(txt)

# the html: the old page's head, style and script; the body from the md
old = open(os.path.join(T, 'server-update.html')).read()
head = old[:old.index('<main>') + len('<main>')]
tail = old[old.index('</main>'):]
E = html.escape
def inline(s):
    s = E(s, quote=False)
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    s = re.sub(r'(/gmq-test/[a-z.?]*)', r'<code>\1</code>', s)
    return s
lines = md.split('\n')
out, i, in_step, in_ul = [], 0, False, False
def close_ul():
    global in_ul
    if in_ul: out.append('    </ul>'); in_ul = False
def close_step():
    global in_step
    close_ul()
    if in_step: out.append('  </div>'); in_step = False
def open_step():
    global in_step
    close_step(); out.append('  <div class="step">'); in_step = True
title = lines[0][2:]
out.append(f'  <h1>{E(title)}</h1>')
# intro: from "For Marc's" to "Type one command"
i = 1
while not lines[i].startswith("For Marc's"): i += 1
intro = []
while not lines[i].startswith('0. Open Terminal'):
    intro.append(lines[i]); i += 1
para, bullets, after = [], [], []
for l in intro:
    if l.startswith('- '): bullets.append(l[2:])
    elif l.strip(): (after if bullets else para).append(l)
out.append('  <p class="sub">' + inline(' '.join(para)) + '</p>')
out.append('  <ul class="sub">' + ''.join(f'<li>{inline(b)}</li>' for b in bullets) + '</ul>')
out.append('  <p class="sub">' + '<br>\n  '.join(inline(a) for a in after) + '</p>')
sub_bullet = False
while i < len(lines):
    l = lines[i]
    if not l.strip(): i += 1; continue
    if l.startswith('----'): i += 1; continue
    nxt = lines[i + 1] if i + 1 < len(lines) else ''
    if nxt.startswith('----'):
        close_step(); out.append(f'  <h2>{E(l)}</h2>'); i += 1; continue
    m = re.match(r'^(\d)\. (.*)$', l)
    if m or l.startswith('Undo ') or l.startswith('On the Mac: make a key') or l.startswith('Then tell Terminal'):
        if not l.startswith('Then tell Terminal'): open_step()
        if m:
            t = m.group(2); a, _, b = t.partition('. ') if not t.endswith('.') or '(' in t else (t, '', '')
            if t.startswith('Open Terminal'):
                out.append('    <p><span class="num">0. Open Terminal</span>' + inline(t[len('Open Terminal'):]) + '</p>')
            else:
                out.append(f'    <p><span class="num">{m.group(1)}. {inline(t)}</span></p>')
        elif l.startswith('Undo '):
            out.append('    <p><span class="num">Undo</span> ' + inline(l[5:]) + '</p>')
        elif l.startswith('On the Mac: make a key'):
            out.append('    <p><span class="num">On the Mac:</span> ' + inline(l[len('On the Mac: '):]) + '</p>')
        else:
            out.append('    <p><span class="num">Then tell Terminal your server, once.</span> ' + inline(l[len('Then tell Terminal your server, once. '):]).replace('root@', '<code>root@</code>', 1) + '</p>')
        i += 1; continue
    if l.startswith('    '):
        close_ul()
        cmd = l[4:]
        btn = '' if 'PASTE-THE-WHOLE-LINE' in cmd else '<button type="button">Copy</button>'
        out.append(f'    <div class="cmd"><pre>{E(cmd, quote=False)}</pre>{btn}</div>'); i += 1; continue
    if l.startswith('- ') or l.startswith('  - '):
        if not in_ul: out.append('    <ul>'); in_ul = True
        if l.startswith('  - '):
            # nested bullets: one inner list per run
            run = []
            while i < len(lines) and lines[i].startswith('  - '):
                run.append(lines[i][4:]); i += 1
            out[-1] = out[-1][:-5] + '<ul>' + ''.join(f'<li>{inline(r)}</li>' for r in run) + '</ul></li>'
            continue
        out.append(f'      <li>{inline(l[2:])}</li>'); i += 1; continue
    close_ul()
    if re.fullmatch(r'[0-9a-f]{64}', l):
        out[-1] = out[-1][:-4] + f'<br><code>{l}</code></p>'; i += 1; continue
    if l.startswith('Never type your server address'):
        close_step(); out.append(f'  <p class="small">{inline(l)}</p>'); i += 1; continue
    if l.startswith('You should see') or l.startswith('It must print exactly') or l.startswith('The last number should be'):
        a, b = (l.split(' (', 1) + [''])[:2]
        out.append('    <p><span class="expect">' + inline(a) + '</span>' + (' (' + inline(b) if b else '') + '</p>'); i += 1; continue
    out.append(f'    <p>{inline(l)}</p>'); i += 1
close_step()
page = head + '\n' + '\n'.join(out) + '\n' + tail
page = page.replace('<title>Server update steps</title>', '<title>Server update steps</title>')
open(os.path.join(T, 'server-update.html'), 'w').write(page)
print('wrote md, txt, html')
