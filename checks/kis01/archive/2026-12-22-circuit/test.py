"""Touch layouts, previous two-row recovery and the thirteenth card."""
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
 game=here.parent/'2026-12-22-cargo'/'KIS-Cadet.html' if old else here/'KIS-Cadet.html'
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
 def connect(n):p.locator('[data-end="'+str(n)+'"]').tap()
 def read():
  while e('READ.open'):p.tap('#cardok');p.wait_for_timeout(350)
 def reload():
  p.reload(timeout=90000);p.wait_for_timeout(1400)
 issues=[]
 def view(label):
  if old:return
  for w,h in [(320,533),(390,625),(768,1024),(820,1180),(1024,704),(1180,820)]:
   p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(180)
   d=p.locator('#closeLook').evaluate("""d=>{
    const keys=[...d.querySelectorAll('button')].filter(k=>k.offsetWidth);
    const hit=keys.every(k=>{const r=k.getBoundingClientRect();return k.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))});
    return [d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight,d.scrollTop,
     Math.min(...keys.map(k=>k.offsetWidth)),Math.min(...keys.map(k=>k.offsetHeight)),hit];
   }""")
   print(label,w,h,d)
   bad=max(d[:3])>1 or min(d[3:5])<44 or not d[-1]
   if w in (320,390,768,1024) or bad:capture(f'{label}-{w}')
   if bad:issues.append((label,w,h,d))
 pilot(p)
 before=e('[S.cards,S.pv,S.parts]')
 capture('room')
 walk(p,'board');tap('Wire the lights')
 for row in range(2):
  digits=list(map(int,p.locator('.contact.core').all_inner_texts()))
  values=[n*10**(2-i) for i,n in enumerate(digits)]
  if not row:
   tap('Switch on')
   assert 'every digit' in p.locator('.signal').inner_text()
   view('empty')
   for i,v in enumerate(values[::-1]):connect(-i-1);connect(v)
   tap('Switch on');view('crossed')
   assert e('!S.done.board&&S.cards.length===12')
   tap('Help');view('help');tap('Hide help')
   for v in values:connect(v)
  else:
   assert e('!S.done.board&&S.cards.length===12')
   view('second')
  for i,v in enumerate(values):connect(-i-1);connect(v)
  tap('Switch on')
 capture('pass')
 if old:
  assert e('S.cards.length===12&&!S.done.board&&rehearsal.story.powerWires.solved===2')
  game=here/'KIS-Cadet.html'
  reload();capture('recovered')
 else:
  view('lit')
  tap('Collect my battle card')
  assert e('!READ.open&&!S.kisPower.notice')
 p.wait_for_timeout(750);read()
 p.locator('#gmqc-add').wait_for(timeout=30000);capture('card');p.tap('#gmqc-add');p.wait_for_timeout(1100)
 assert e('S.done.board&&S.cards.length===13&&S.cards[12].task==="board"')
 assert before==e('[S.cards.slice(0,12),S.pv,S.parts]')
 log=e('S.log.filter(r=>r.task==="board")')
 print('Recorded',log)
 assert len(log)==1 and log[0]['tries']==3 and log[0]['misses']==1 and log[0]['help']
 walk(p,'board');tap('Look back');tap('Try 1,432')
 view('extra')
 for i,v in enumerate([1000,400,30,2]):connect(-i-1);connect(v)
 tap('Switch on');assert e('rehearsal.story.powerWires.extra.powered')
 tap('Back to the lights');tap('Back to the room')
 reload();capture('after')
 assert e('S.cards.length===13&&S.log.filter(r=>r.task==="board").length===1&&rehearsal.story.powerWires.extra.powered')
 assert before==e('[S.cards.slice(0,12),S.pv,S.parts]')
 print('PASS 13 cards, four fitted parts, optional board and reload. Issues',issues)
 assert not issues
 b.close()
