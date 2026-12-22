"""Weapons Coding touch, timing and return. --old upgrades an unclaimed pass from the last release."""
from pathlib import Path
import shutil,sys
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
old='--old' in sys.argv
out=here/('saved' if old else 'final' if '--final' in sys.argv else 'release')
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':820,'height':1180},is_mobile=True,has_touch=True,offline=True,reduced_motion='reduce')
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
 walk('dock_nav');walk('nav_launch');walk('drones')
 def view(label,selector='#closeLook'):
  for w,h in [(390,625),(768,1024),(820,1180),(1024,704),(1180,820)]:
   p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(220)
   d=p.locator(selector).evaluate('d=>[d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight,d.scrollTop]')
   print(label,w,h,d)
   if w in (390,768,1024) or max(d)>1:p.screenshot(path=out/f'{label}-{w}.jpg',quality=88)
   assert max(d)<=1,(label,w,h,d)
   assert not errors,errors
 if old:
  tap('Play without a timer')
 else:
  view('intro')
  tap('Play without a timer');view('untimed')
  tap('Finished! Next group');view('missed')
  tap('Try this group again')
  next(b for b in p.locator('.space button').all() if not int(b.inner_text())%2).tap()
  view('wrong');tap('Try this group again')
  tap('Help');view('help');tap('Back to the test');tap('Back to Launch Bay');walk('drones')
  tap('Start timer');view('timed')
  p.locator('.space button').filter(has_text='').first.wait_for()
  x=next(b for b in p.locator('.space button').all() if int(b.inner_text())%2)
  x.tap()
  tap('Back to Launch Bay')
  left=e('rehearsal.story.cannon.remaining')
  assert 0<left<15000
  p.reload(timeout=90000);p.wait_for_timeout(900);walk('drones')
  assert e('rehearsal.story.cannon.remaining')==left and e('rehearsal.story.cannon.lit.length===1')
  p.locator('.begin').tap()
  p.wait_for_timeout(left+350)
  assert 'Time’s up' in p.locator('.reply').inner_text() and not e('S.done.drones')
  view('timeout')
  tap('Turn timer off');tap('Try this group again')
  assert e('rehearsal.story.cannon.lit.length===0')
 for i in range(6):
  for btt in p.locator('.space button').all():
   if btt.is_enabled() and int(btt.inner_text())%2:btt.tap()
  if not old and i in (0,5):view('first' if i==0 else 'last')
  assert not e('S.done.drones')
  p.locator('.patrol .next').tap()
 if old:
  assert not e('S.done.drones') and e('rehearsal.story.cannon.open')
  assert p.get_by_role('button',name='Test cannons').is_visible()
  capture('old-unlock')
  tap('Back to Launch Bay')
  game=here/'KIS-Cadet.html'
  p.reload(timeout=90000);p.wait_for_timeout(950)
 else:
  view('passed')
  assert p.locator('.patrol .results section span').all_inner_texts()==['16 targets hit','20 ships safe']
  assert p.locator('.patrol .results section strong').all_inner_texts()==['ODD codes','EVEN codes']
  assert 'Fire again' not in p.locator('.patrol').inner_text()
  tap('Collect my battle card')
 capture('award');collect()
 assert e('S.cards.length===1&&S.done.drones&&S.cards[0].task==="drones"')
 first=e('S.cards[0]')
 walk('drones');view('revisit')
 assert not p.locator('.patrol .next').is_visible()
 tap('Practise again');tap('Play without a timer')
 for i in range(6):
  for btt in p.locator('.space button').all():
   if int(btt.inner_text())%2:btt.tap()
  p.locator('.patrol .next').tap()
 capture('replayed')
 assert not p.get_by_role('button',name='Collect my battle card').is_visible()
 tap('Back to Launch Bay')
 p.reload(timeout=90000);p.wait_for_timeout(1000)
 assert first==e('S.cards[0]') and e('S.cards.length===1&&S.log.filter(l=>l.task==="drones").length===1')
 print('PASS old' if old else 'PASS new')
 b.close()
