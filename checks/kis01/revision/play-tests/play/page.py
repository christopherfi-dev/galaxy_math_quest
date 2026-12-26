"""The phone copy inside a full copy of the live site: own saves, no missing files, no outside calls."""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
import re, json
from pathlib import Path
base='http://127.0.0.1:3100/galaxy_math_quest/'; out=sys.argv[1]
fg=(Path('@REPO@/checks/kis01/archive/2026-12-23-fg/Station.html')).read_text()
klass=Path('@WORK@/site/galaxy_math_quest/index.html').read_text()
keys=sorted(set(re.findall(r"['\"`]((?:gmq|trail)[-_][\w-]+|kis-fg[\w-]*)['\"`]",fg+klass)))
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='@CHROME@'); c=b.new_context(viewport=dict(width=390,height=760),is_mobile=True,has_touch=True,service_workers='block')
    g=Play.__new__(Play); g.dev='phone'; g.out=out; g.errors=[]; g.p=c.new_page(); outside=[]; missing=[]
    g.p.on('pageerror',lambda e:g.errors.append(str(e))); g.p.on('response',lambda r:missing.append((r.status,r.url)) if r.status>=400 else None)
    g.p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) else (outside.append(r.request.url),r.abort()))
    # Pretend class and F/G saves are already on this device.
    g.p.goto(base+'rooms/img/tm_tc12_1180.jpg'); g.ev("ks=>ks.forEach(k=>localStorage.setItem(k,'KEEP '+k))",keys)
    g.p.goto(base+'kis-dev/rooms/',timeout=90000); g.w(1500); g.close(); g.shot('1-dock')
    print('start',g.ev("rehearsal.story.room"))
    g.spot('dock_mess'); g.close(); g.shot('2-dining'); g.spot('mess_survey'); g.close(); g.shot('3-survey')
    g.spot('parcel'); print(g.text()); g.close()
    g.p.reload(timeout=90000); g.w(1500); g.close(); print('after reload',g.ev("rehearsal.story.room")); g.shot('4-reload')
    changed=[k for k in keys if g.ev("k=>localStorage.getItem(k)",k)!='KEEP '+k]
    print('class and F/G saves planted',len(keys),'changed',changed); print('new keys',g.ev("ks=>Object.keys(localStorage).filter(k=>!ks.includes(k))",keys))
    print('missing',missing,'outside',outside,'errors',g.errors); b.close()
