"""Recreate the reported score with a synthetic guest, then check saved progress."""
from pathlib import Path
import shutil,sys
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
old='--old' in sys.argv
out=here/('saved' if old else 'release')
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':820,'height':1180},is_mobile=True,has_touch=True,offline=True,reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 game=here.parent/'2026-12-22-ammo'/'KIS-Cadet.html' if old else here/'KIS-Cadet.html'
 p.route('**/*',lambda r:r.fulfill(path=game) if r.request.resource_type=='document' else r.abort())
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
 def collect():
  p.wait_for_timeout(900)
  if e('READ.open'):p.tap('#cardok')
  p.locator('#gmqc-add').tap(timeout=30000)
  p.wait_for_timeout(1000)
 if not old:
  walk('nia');capture('nia');tap('Where’s the ammo?');capture('where');tap('Leave')
 walk('racks');tap('Try it')
 if not old:
  capture('even');assert 'EVEN' in p.locator('#msg').inner_text()
 for el in p.locator('button.supplyRack').all():
  if el.locator('svg g').count()%2:el.tap()
 tap('Lock the racks');tap('Back to the room');collect()
 first=e('S.cards[0]')
 assert first['task']=='racks'
 wall=p.locator('#wallHost')
 def btn(key):wall.locator('#'+key).tap()
 def submit(value):
  wall.locator('#answer').fill(str(value))
  wall.locator('form button').tap()
 def size(w,h):
  p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(270)
 def view(label):
  if old:return
  for w,h in [(390,625),(393,650),(768,1024),(820,1180),(1024,704),(1180,820)]:
   size(w,h)
   d=e('''()=>{let d=document.querySelector('#closeLook');return [d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight,d.scrollTop]}''')
   print(label,w,h,d)
   assert max(d)<=1,(label,w,h,d)
   if w in (390,768,1024):p.screenshot(path=out/f'{label}-{w}.jpg',quality=88)
   assert not errors,errors
 if not old:
  walk('nia');capture('packed');tap('Why 32 to 40 points?');capture('reason');tap('Leave')
 walk('target');capture('ask');tap('Try it');view('intro')
 if not old:
  btn('slow')
  wall.locator('.socket:enabled').first.tap();view('live')
  btn('stop');submit(98);view('wrong')
  assert not e('S.done.target')
  btn('again')
 wall.locator('summary').tap();btn('classic')
 for n in (9,6,5,6,6):tap('Hit '+str(n))
 btn('stop');view('stop');submit(32);view('split')
 submit(15);assert not e('S.done.target')
 submit(16);capture('pass')
 assert e('rehearsal.story.cannonTrial.power===16')
 if old:
  assert e('S.cards.length===1&&!S.done.target')
  tap('Back to the room')
  game=here/'KIS-Cadet.html'
 else:
  assert e('S.cards.length===2&&S.done.target')
  view('won')
 p.reload(timeout=90000);p.wait_for_timeout(950);capture('reload')
 assert e('S.cards.length===2&&S.done.target&&S.done.racks')
 collect()
 assert first==e('S.cards[0]')
 assert e('S.log.filter(l=>l.task==="target"&&l.share===16&&l.total===32&&l.misses===1).length===1')
 walk('target');tap('See my round');capture('review')
 assert '2 of 3' in wall.locator('#why').inner_text()
 assert not wall.locator('#finish').is_visible()
 btn('again');wall.locator('summary').tap();btn('classic')
 for n in (9,9,8,8):tap('Hit '+str(n))
 btn('stop');submit(34);submit(17);capture('retry')
 assert e('S.cards.length===2&&rehearsal.story.cannonTrial.power===17&&S.log.find(l=>l.task==="target").total===32')
 print('PASS old' if old else 'PASS new')
 b.close()
