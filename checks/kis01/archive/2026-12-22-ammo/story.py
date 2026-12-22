"""Isolated guest. Walk, decline, ask again, guess, reload before reveal."""
from pathlib import Path
import shutil,sys
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
tablet='--tablet' in sys.argv
out=here/('ipad' if tablet else 'mobile')
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':820,'height':1180} if tablet else {'width':390,'height':625},is_mobile=True,has_touch=True,offline=True,reduced_motion='no-preference' if tablet else 'reduce')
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
 if tablet:
  walk('dock_shield');walk('shield_weapons')
 else:
  # The independent player tapped a second time while walking out.
  # Replay the same visible door and arrow with one tap each, waiting for arrival.
  for x,y,room in [(60,149,'shield'),(195,246,'weapons')]:
   capture('before-'+room)
   p.touchscreen.tap(x,y)
   for _ in range(180):
    if e('rehearsal.story.room')==room and e('!rehearsal.engine.walking&&!rehearsal.engine.busy'):break
    p.wait_for_timeout(100)
   p.wait_for_timeout(500)
   capture('arrived-'+room)
   assert e('rehearsal.story.room')==room and not p.locator('#exhibit[open]').count()
 walk('nia');capture('nia')
 assert 'Ammo Count' in p.locator('#cardtext').inner_text()
 for i,label in enumerate(['Why fire together?', 'Why a model?', 'What should I watch?', 'What else needs testing?', 'Where’s the ammo?']):
  tap(label);capture('reply'+str(i));tap('Ask Nia again')
 tap('Leave');capture('after-nia');walk('racks');capture('first');assert 'Ammo Count' in p.locator('#cardtext').inner_text();tap('Leave');walk('racks');tap('Try it')
 capture('open')
 y=p.locator('.supplyRack').first.bounding_box()['y']
 for el in p.locator('button.supplyRack').all():el.tap()
 tap('Lock the racks');tap('Help');capture('guess')
 assert abs(p.locator('.supplyRack').first.bounding_box()['y']-y)<1
 assert not e('S.done.racks||S.cards.length')
 for w,h in ([(768,1024),(810,1080),(820,1180),(1024,704),(1024,768),(1080,810),(1180,820)] if tablet else [(320,568),(390,625)]):
  p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(310)
  overflow=e('(()=>{let d=document.querySelector("#closeLook");return [d.scrollHeight-d.clientHeight,d.scrollWidth-d.clientWidth]})()')
  print(w,h,overflow)
  assert max(overflow)<=1
  capture(f'help{w}x{h}')
 for el in p.locator('button.supplyRack').all():
  if el.locator('svg g').count()%2:el.tap()
 tap('Lock the racks');capture('success')
 assert e('S.done.racks&&S.cards.length===1&&!S.parts.length')
 if tablet:
  tap('Back to the room');capture('progress')
 else:
  p.reload(timeout=90000);p.wait_for_timeout(1100);capture('interrupted')
 if e('READ.open'):p.tap('#cardok')
 p.locator('#gmqc-add:enabled').wait_for(timeout=30000)
 capture('card')
 p.locator('#gmqc-add').tap(timeout=30000)
 p.wait_for_timeout(1600);capture('returned')
 if e('READ.open'):p.tap('#cardok')
 walk('nia');capture('thanks')
 assert e('S.cards.length===1&&S.log.filter(l=>l.task==="racks").length===1')
 b.close()
