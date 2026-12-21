"""Informed guest check. Seed completed jobs, then use real choices and reloads."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,shutil,hashlib
html=Path(sys.argv[1] if len(sys.argv)>1 else '../review-a.html').resolve()
print('SHA256',hashlib.sha256(html.read_bytes()).hexdigest(),flush=True)
def start(c):
 p=c.new_page()
 p.set_default_timeout(40000)
 p.on('pageerror',lambda s: print('EXC',s))
 p.add_init_script("""(()=>{
 window.GMQ_NO_CARDPOP=true;
 })()""")
 p.goto('http://localhost:8565/offline/',timeout=120000)
 p.wait_for_timeout(300)
 return p
def hit(p,name):
 p.get_by_role('button',name=name,exact=True).tap()
 p.wait_for_timeout(155)
def info(p):
 print(p.evaluate("""()=>({coach:document.querySelector('#coach[open]')?.dataset.stage,read:READ.open?document.querySelector('#cardtext').innerText:false,room:rehearsal.story.room,marks:S.done,choice:S.kisShield?.choice,added:S.pv,stored:JSON.parse(localStorage.getItem(KEY)).kisShield?.choice,mission:document.querySelector('#mission').textContent})"""),flush=True)
def run(c):
 p=start(c)
 print('Start')
 hit(p,'Cadet 1')
 hit(p,'Skip')
 hit(p,'Later')
 p.evaluate("""()=>{S.tally.room='ks_shield';S.tally.x=1000;S.tally.y=740;S.done={calib:true,battle:true,grid:true}; S.packSeed=81064;save()}""")
 p.reload(timeout=120000)
 print('Recovered cards',p.evaluate('S.cards.map(c=>[c.id,c.task,c.unseen])'))
 p.evaluate("""()=>{for(const card of S.cards)delete card.unseen;save()}""")
 info(p)
 stale=start(c)
 p.evaluate("act('coach rae')")
 p.wait_for_timeout(2300)
 info(p)
 p.locator('[data-coach="draw"]').tap()
 info(p)
 p.reload(timeout=120000)
 p.wait_for_timeout(550)
 info(p)
 p.evaluate("act('coach rae')")
 p.wait_for_timeout(2300)
 info(p)
 print('Other, stale tab')
 stale.evaluate("act('coach rae')")
 stale.locator('#coach[open], #card:not([hidden])').first.wait_for(state="visible", timeout=12000)
 info(stale)
 if stale.locator('[data-coach="safe"]').is_visible():
  stale.locator('[data-coach="safe"]').tap()
  info(stale)
  p.reload(timeout=120000)
  p.wait_for_timeout(550)
  print('After stale choice, reload original tab')
  info(p)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 c=b.new_context(offline=True,viewport={'width':1024,'height':768},has_touch=True,reduced_motion='reduce')
 c.route('**/*',lambda r:r.fulfill(path=html,content_type='text/html') if r.request.resource_type=='document' else r.abort())
 run(c)
 b.close()
