"""Offline full Weapons course, timer, replay and part handoff. --old updates a starred guest."""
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
 game=here.parent/'2026-12-22-target'/'KIS-Cadet.html' if old else here/'KIS-Cadet.html'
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
 walk('dock_shield');walk('shield_weapons')
 def collect():
  p.wait_for_timeout(900)
  if e('READ.open'):p.tap('#cardok')
  p.locator('#gmqc-add').tap(timeout=30000)
  p.wait_for_timeout(1000)
 walk('racks');tap('Try it')
 for el in p.locator('button.supplyRack').all():
  if el.locator('svg g').count()%2:el.tap()
 tap('Lock the racks');tap('Back to the room');collect()
 first=e('S.cards[0]')
 assert first['task']=='racks'
 wall=p.locator('#wallHost')
 walk('target');tap('Try it')
 wall.locator('summary').tap();wall.locator('#classic').tap()
 for n in (9,6,5,6,6):tap('Hit '+str(n))
 wall.locator('#stop').tap()
 for ans in (32,16):
  wall.locator('#answer').fill(str(ans));wall.locator('form button').tap()
 wall.locator('#finish').tap();collect()
 assert e('S.cards.length===2')
 capture('second')
 walk('nia');capture('before-test')
 if not old:
  tap('How can I tell them apart?');capture('why');tap('Back to Nia');tap('Where do I go?');capture('where')
 tap('Leave')
 for step in ('weapons_shield','shield_dock','dock_nav','nav_launch','drones'):walk(step)
 def view(label,selector='#closeLook'):
  for w,h in [(390,625),(768,1024),(820,1180),(1024,704),(1180,820)]:
   p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(220)
   d=p.locator(selector).evaluate('d=>[d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight,d.scrollTop]')
   print(label,w,h,d)
   if w in (390,768,1024) or max(d)>1:p.screenshot(path=out/f'{label}-{w}.jpg',quality=88)
   assert max(d)<=1,(label,w,h,d)
   assert not errors,errors
 if not old:
  view('intro')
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
  p.locator('.patrol footer .gold').tap()
 assert not e('S.done.drones')
 tap('Test cannons');capture('passed')
 if old:
  assert e('S.cards.length===2')
  tap('Back to Launch Bay')
  game=here/'KIS-Cadet.html'
  p.reload(timeout=90000);p.wait_for_timeout(1000)
 else:
  view('passed');tap('Collect my battle card')
 capture('congratulations');collect()
 assert first==e('S.cards[0]')
 assert e('S.cards.length===3&&S.done.drones&&S.parts.includes("Weapons")&&!S.pv?.Weapons')
 walk('drones');tap('Fire again');tap('Practise again');tap('Play without a timer')
 tap('Back to Launch Bay')
 assert e('S.cards.length===3&&S.log.filter(l=>l.task==="drones").length===1')
 for step in ('launch_nav','nav_dock','dock_shield','shield_weapons','nia'):walk(step)
 capture('nia');tap('Why did I earn them?');capture('why-earned');tap('Back to Nia');tap('Choose my Weapons')
 assert p.locator('#coach [data-shield]').count()==4 and not p.locator('[data-coach=challenge]').count()
 for card in p.locator('#coach [data-shield]').all():card.tap()
 view('compare','#coach')
 tap('Take Standard' if old else 'Lucky Draw')
 pick=e('S.kisWeapons.choice')
 p.wait_for_timeout(960);capture('draw')
 p.locator('[data-coach=carry]').wait_for(timeout=25000)
 view('choice','#coach')
 if not old:
  tap('Watch again');p.locator('[data-coach=carry]').wait_for(timeout=25000)
 tap('Back to the bay')
 assert pick==e('S.kisWeapons.choice') and not e('S.pv?.Weapons')
 p.reload(timeout=90000);p.wait_for_timeout(950)
 assert pick==e('S.kisWeapons.choice')
 walk('weapons_shield');walk('shield_dock');walk('calib');capture('ship')
 tap('Add Weapons');view('fit')
 tap('Test my Weapons');capture('test')
 tap('Leave')
 p.reload(timeout=90000);p.wait_for_timeout(1000)
 capture('fitted')
 assert e('S.pv.Weapons.i===S.kisWeapons.choice.i&&S.cards.length===3&&S.pvN===1')
 assert p.locator('[data-prop=calib] .mounted-cannon').count()==2
 print('PASS',pick)
 b.close()
