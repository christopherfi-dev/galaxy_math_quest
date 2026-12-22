"""Touch the play symbol on the wall and finish all groups in the published candidate."""
from pathlib import Path
import shutil,sys
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
old='--old' in sys.argv
out=here/'wall'
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':1024,'height':768},is_mobile=True,has_touch=True,offline=True,reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 game=here.parent/'2026-12-22-coding'/'KIS-Cadet.html' if old else here/'KIS-Cadet.html'
 p.route('**/*',lambda r:r.fulfill(path=game) if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:8964/galaxy_math_quest/kis-dev/',timeout=90000)
 p.set_default_timeout(25000)
 e=p.evaluate
 def capture(name):
  p.screenshot(path=out/(name+'.jpg'),quality=88)
  print(name,p.locator('body').inner_text()[-480:])
  assert not errors,errors
 def tap(name):
  p.get_by_role('button',name=name,exact=True).tap()
  p.wait_for_timeout(300)
 def walk(key):
  if key=='nia':
   p.touchscreen.tap(*e("""()=>{
    const m=rehearsal.engine.matesAt().find(m=>m.id==='worker'),b=document.querySelector('.rm-stage').getBoundingClientRect();
    return [b.x+m.x*b.width/2000,b.y+(m.y-m.h/2)*b.height/1125];
   }"""))
  else:e('id=>rehearsal.engine.tapSpot(id)',key)
  p.wait_for_timeout(400)
  for _ in range(180):
   if e('!rehearsal.engine.walking&&!rehearsal.engine.busy'):break
   p.wait_for_timeout(100)
  p.wait_for_timeout(430)
 tap('Cadet 1');tap('Skip');tap('Later')
 while e('READ.open'):p.tap('#cardok');p.wait_for_timeout(350)
 def collect():
  p.wait_for_timeout(900)
  if e('READ.open'):p.tap('#cardok')
  p.locator('#gmqc-add').tap(timeout=30000)
  p.wait_for_timeout(1000)

 walk('dock_nav');walk('nav_launch')
 p.wait_for_timeout(900);capture('launch')
 assert 'yellow play button' in p.locator('body').inner_text()
 icon=p.locator('[data-prop=drones] .rangePlay').bounding_box()
 p.touchscreen.tap(icon['x']+icon['width']/2,icon['y']+icon['height']/2)
 p.locator('.patrol .untimed').wait_for(timeout=20000);capture('start')
 tap('Play without a timer')
 for i in range(6):
  for btt in p.locator('.space button').all():
   if int(btt.inner_text())%2:btt.tap()
  if i==0:capture('next')
  tap('Finished! Next group' if i<5 else 'Finish the test')
 capture('pass')
 assert '16 targets hit' in p.locator('.patrol').inner_text()
 assert '20 ships safe' in p.locator('.patrol').inner_text()
 tap('Collect my battle card');collect()
 capture('stars')
 assert e('S.done.drones&&S.cards.length===1')
 assert p.locator('[data-prop=drones] .rangeStar').count()==2
 print('PASS play button, six groups, stars and card')
 b.close()
