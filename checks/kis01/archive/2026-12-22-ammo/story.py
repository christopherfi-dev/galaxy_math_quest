"""Isolated guest. Walk, decline, ask again, guess, reload before reveal."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
out=here/'story'
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':390,'height':625},is_mobile=True,has_touch=True,offline=True,reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 p.route('**/*',lambda r:r.fulfill(path=here/'KIS-Cadet.html') if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:8964/galaxy_math_quest/kis-dev/',timeout=90000)
 p.set_default_timeout(16000)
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
 walk('dock_shield');walk('shield_weapons')
 walk('nia');capture('nia')
 for i,label in enumerate(['Why fire together?', 'Why a model?', 'What should I watch?', 'What else needs testing?', 'Where’s the ammo?']):
  tap(label);capture('reply'+str(i));tap('Ask Nia again')
 tap('Leave');walk('racks');capture('first');tap('Leave');walk('racks');tap('Try it')
 for el in p.locator('button.supplyRack').all():el.tap()
 tap('Lock the racks');tap('Help');capture('guess')
 assert not e('S.done.racks||S.cards.length')
 for w,h in [(320,568),(390,625),(768,1024),(1024,768),(390,625)]:
  p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(310)
  print(w,e('(()=>{let d=document.querySelector("#closeLook");return [d.scrollHeight-d.clientHeight,d.scrollWidth-d.clientWidth]})()'))
  capture('help'+str(w))
 for el in p.locator('button.supplyRack').all():
  if el.locator('svg g').count()%2:el.tap()
 tap('Lock the racks');capture('success')
 assert e('S.done.racks&&S.cards.length===1&&!S.parts.length')
 p.reload(timeout=90000);p.wait_for_timeout(1100);capture('interrupted')
 if e('READ.open'):p.tap('#cardok')
 p.locator('#gmqc-add').tap(timeout=30000)
 p.wait_for_timeout(1600);capture('returned')
 if e('READ.open'):p.tap('#cardok')
 walk('nia');capture('thanks')
 assert e('S.cards.length===1&&S.log.filter(l=>l.task==="racks").length===1')
 b.close()
