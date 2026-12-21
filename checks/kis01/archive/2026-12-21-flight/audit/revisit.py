"""Informed guest check. Meet Jo and knock before doing any work."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,shutil,hashlib
html=Path(sys.argv[1] if len(sys.argv)>1 else '../review-a.html').resolve()
print('SHA256',hashlib.sha256(html.read_bytes()).hexdigest(),flush=True)
def start(c):
 p=c.new_page()
 p.set_default_timeout(18000)
 p.on('pageerror',lambda s: print('EXC',s))
 p.goto('http://localhost:8565/offline/',timeout=120000)
 p.wait_for_timeout(300)
 return p
def hit(p,name):
 p.get_by_role('button',name=name,exact=True).tap()
 p.wait_for_timeout(155)
def walk(p,key):
 p.evaluate('i=>rehearsal.engine.tapSpot(i)',key)
 p.wait_for_timeout(250)
 for _ in range(150):
  if not p.evaluate('rehearsal.engine.walking || rehearsal.engine.busy'):break
  p.wait_for_timeout(100)
 else:raise AssertionError(key)
 p.wait_for_timeout(170)
def info(p):
 print(p.evaluate("""()=>({coach:document.querySelector('#coach[open]')?.dataset.stage,read:READ.open?document.querySelector('#cardtext').innerText:false,room:rehearsal.story.room,marks:S.done,choice:S.kisShield?.choice,added:S.pv,stored:JSON.parse(localStorage.getItem(KEY)).kisShield?.choice,mission:document.querySelector('#mission').textContent})"""),flush=True)
def run(c):
 p=start(c)
 hit(p,'Cadet 1')
 hit(p,'Skip')
 hit(p,'Later')
 print('Knock before training')
 walk(p,'jo')
 hit(p,'Why two taps?')
 hit(p,'Leave')
 walk(p,'calib')
 hit(p,'Knock twice')
 p.tap('#cardok')
 walk(p,'jo')
 info(p)
 hit(p,'Leave')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 c=b.new_context(offline=True,viewport={'width':1024,'height':768},has_touch=True,reduced_motion='reduce')
 c.route('**/*',lambda r:r.fulfill(path=html,content_type='text/html') if r.request.resource_type=='document' else r.abort())
 run(c)
 b.close()
