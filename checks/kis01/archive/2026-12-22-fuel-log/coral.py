"""Recreate the figures in Marc's Coral screenshot with an offline synthetic pilot."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil
here=Path(__file__).resolve().parent
out=here/'coral'
out.mkdir(exist_ok=True)
game=here.parent/'2026-12-22-fuel'/'KIS-Cadet.html'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':320,'height':533},is_mobile=True,has_touch=True,offline=True,reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 p.route('**/*',lambda r:r.fulfill(path=game) if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:8964/galaxy_math_quest/kis-dev/',timeout=90000)
 e=p.evaluate
 def tap(name):
  p.get_by_role('button',name=name,exact=True).tap(timeout=18000)
  p.wait_for_timeout(320)
 def walk(key):
  e('id=>rehearsal.engine.tapSpot(id)',key)
  p.wait_for_timeout(450)
  for _ in range(180):
   if e('!rehearsal.engine.walking&&!rehearsal.engine.busy'):break
   p.wait_for_timeout(100)
  p.wait_for_timeout(450)
 def shot(name):
  p.screenshot(path=out/(name+'.jpg'),quality=92)
  assert not errors,errors
 def hit(key):p.locator('.fuelDesk [data-fuel="'+key+'"]').tap(timeout=8000)
 def answer(n):
  for k in str(n):hit('digit'+k)
  hit('check')
 tap('Cadet 1');tap('Skip');tap('Later')
 while e('READ.open'):p.tap('#cardok');p.wait_for_timeout(360)
 walk('dock_nav')
 e("""()=>{rehearsal.story.fuelPlan.routes=[
   {cost:[38,57,44],add:45},{cost:[43,60,22],add:32},{cost:[48,52,29],add:43},
   {cost:[53,37,46],add:35},{cost:[50,41,52],add:39}] }""")
 walk('fuel');tap('Test routes');hit('route0')
 hit('decidetrue');answer(62);hit('decidetrue');answer(5);answer(50);hit('decidetrue');answer(6)
 assert p.locator('.fuelDesk .decision').last.inner_text()=='Stopped early'
 saved=e('rehearsal.story.fuelPlan')
 shot('before')
 game=here/'KIS-Cadet.html'
 p.reload(timeout=90000);p.wait_for_timeout(1050)
 walk('fuel');tap('Keep testing')
 assert saved==e('rehearsal.story.fuelPlan')
 print('PASS old chart and progress identical on return')
 def check(label):
  assert p.locator('.decision').all_inner_texts()==['Reached Voltara','Not enough fuel']
  for w,h in [(320,533),(360,600),(390,625),(768,1024),(1024,704)]:
   p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(200)
   measures=e("""()=>{
    const rect=s=>document.querySelector(s).getBoundingClientRect(),d=document.getElementById('closeLook');
    return [d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight,
       rect('.fuelLegend').top-Math.max(...Array.from(document.querySelectorAll('.portLabel'),n=>n.getBoundingClientRect().bottom)),
       rect('.fuelSky').bottom-rect('.fuelLegend').bottom,
       rect('.fuelControls').top-rect('.fuelSky').bottom]
   }""")
   print(label,w,h,'scroll x/y, gaps before/after caption and above buttons',measures)
   shot(f'{label}-{w}')
   assert max(measures[:2])<=1 and min(measures[2:])>=0
 check('land')
 assert '6 units left' in p.locator('.fuelLocation').inner_text()
 tap('Reached Voltara')
 hit('route1');hit('decidetrue');answer(57);hit('decidefalse');answer(3)
 check('short')
 tap('Not enough fuel')
 assert p.locator('.routeName span').all_inner_texts()[:2]==['Reached Voltara','Not enough fuel']
 assert not e('S.done.fuel') and not errors
 shot('log')
 print('PASS Coral landed with 6 left, Jade 3 short. Both recorded. No premature award.')
 b.close()
