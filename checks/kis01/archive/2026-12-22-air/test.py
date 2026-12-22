"""Emergency Power, legacy rewards, Lamp Bot and fitting the fifth part."""
from pathlib import Path
import shutil,sys
from playwright.sync_api import sync_playwright
from fixture import pilot,walk
here=Path(__file__).resolve().parent
old='--old' in sys.argv
out=here/('upgrade' if old and '--final' in sys.argv else 'previous' if old else 'checked' if '--final' in sys.argv else 'layouts')
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':820,'height':1180},is_mobile=True,has_touch=True,offline=True)
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 game=here.parent/'2026-12-22-circuit'/'KIS-Cadet.html' if old else here/'KIS-Cadet.html'
 p.route('**/*',lambda r:r.fulfill(path=game) if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:8964/galaxy_math_quest/kis-dev/',timeout=90000)
 p.set_default_timeout(30000)
 e=p.evaluate
 def capture(name):
  p.screenshot(path=out/(name+'.jpg'),quality=86)
  assert not errors,errors
 def tap(name):
  p.get_by_role('button',name=name,exact=True).tap()
  p.wait_for_timeout(300)
 def hit(*keys):
  for key in keys:p.locator(f'[data-air="{key}"]').tap()
 def swaps(*keys):
  for key in keys:p.locator(f'[data-swap="{key}"]').tap()
 def reload():
  p.reload(timeout=90000);p.wait_for_timeout(1500)
 def collect(n):
  p.wait_for_timeout(800)
  while e('READ.open'):p.tap('#cardok');p.wait_for_timeout(300)
  p.locator('#gmqc-add').wait_for(timeout=30000);capture('card-'+str(n))
  if not old:
   assert 'Emergency Power passed!' in p.locator('#log').text_content()
   assert p.locator('#gmqc-add').inner_text()=='Add to my cards'
  p.tap('#gmqc-add');p.wait_for_timeout(1100)
 issues=[]
 def view(label):
  if old:return
  for w,h in [(320,533),(390,614),(390,844),(768,1024),(820,1180),(1024,704),(1180,820)]:
   p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(120)
   d=p.locator('#closeLook').evaluate("""d=>{
    const keys=[...d.querySelectorAll('button')].filter(k=>k.offsetWidth);
    const hit=keys.every(k=>{const r=k.getBoundingClientRect();return k.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))});
    return [d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight,d.scrollTop,
     Math.min(...keys.map(k=>k.offsetWidth)),Math.min(...keys.map(k=>k.offsetHeight)),hit];
   }""")
   bad=max(d[:3])>1 or min(d[3:5])<44 or not d[-1]
   if bad or (w,h) in [(390,614),(768,1024),(1024,704)]:capture(f'{label}-{w}x{h}')
   if bad:issues.append((label,w,h,d));print('ISSUE',issues[-1])
  print(label,'checked')
 pilot(p,not old)
 n=e('S.cards.length')
 before=e('[S.cards,S.pv]')
 capture('room')
 if old:
  walk(p,'alloc');tap('Help the robots')
  swaps(1,3,'send','next',1,2,'send','next',2,1,'send','mission')
  swaps('bot1',1,1,'send','bot4',3,0,'send','bot3',2,3,'send','bot0',1,4,'send',9,'send','bot2',2,2,'send',1,5,'send','voice')
  assert e('!!rehearsal.story.radioCrew.reply')
  capture('prior-robots');tap('Back to the room')
  while e('READ.open'):p.tap('#cardok');p.wait_for_timeout(300)
 walk(p,'blocks');tap('Test spare power')
 view('start')
 hit(2,3,2,'send');view('split')
 hit('break10');view('tray')
 hit(1,1,2,'send',3);view('add')
 hit('send');view('left')
 assert '117' not in p.locator('.ap').inner_text()
 hit(2,'send');view('wrong')
 hit('help');view('help')
 hit(1,1,7,'send','break100',1,4,'send',5,'send')
 capture('pass')
 if old:
  assert e('S.cards.length===13&&rehearsal.story.emergencyPower.stage===6')
  game=here/'KIS-Cadet.html'
  reload();capture('recover')
  collect(14)
 else:
  view('pass');tap('Collect my battle card')
 collect(15)
 assert e('S.cards.length===15&&S.done.alloc&&S.done.blocks&&S.parts.includes("Power")')
 assert before==e(f'[S.cards.slice(0,{n}),S.pv]')
 print('15 cards, previous cards and installations intact')
 p.touchscreen.tap(*e("""()=>{
    const m=rehearsal.engine.matesAt().find(m=>m.id==='worker'),b=document.querySelector('.rm-stage').getBoundingClientRect();
    return [b.x+m.x*b.width/2000,b.y+(m.y-m.h/2)*b.height/1125];
 }"""))
 p.wait_for_timeout(1600);capture('lamp');tap('Choose my Power Module')
 assert p.locator('#coach [data-shield]').count()==4 and not p.locator('[data-coach=challenge]').count()
 for i in range(4):p.locator(f'#coach [data-shield="{i}"]').tap()
 capture('choice')
 tap('Take Standard' if old else 'Lucky Draw');pick=e('S.kisPower.choice')
 if not old:
  capture('spin')
  assert p.locator('#coach #pvcard').is_hidden()
  p.locator('[data-coach=carry]').wait_for(timeout=32000)
  capture('result');tap('Watch again')
  p.set_viewport_size({'width':768,'height':1024});p.wait_for_timeout(500);capture('replay')
  assert p.locator('#coach #pvcard').is_hidden()
 p.locator('[data-coach=carry]').wait_for(timeout=32000)
 assert pick==e('S.kisPower.choice')
 tap('Back to the bay');walk(p,'power_nav');walk(p,'nav_dock');walk(p,'calib')
 capture('ship');tap('Add Power Module');capture('mounted')
 assert '5 of 5' in p.locator('.kis-test').inner_text()
 tap('Test my power');capture('test');tap('Leave')
 reload();capture('five')
 assert e('S.cards.length===15&&S.pvN===5&&S.pv.Power.i===S.kisPower.choice.i')
 assert before[0]==e(f'S.cards.slice(0,{n})')
 for k,v in before[1].items():assert v==e('key=>S.pv[key]',k)
 assert p.locator('[data-prop=calib] .mounted-power').count()==1
 print('PASS 15 cards, five fitted parts',pick,'layout issues',issues)
 assert not issues,issues
 b.close()
