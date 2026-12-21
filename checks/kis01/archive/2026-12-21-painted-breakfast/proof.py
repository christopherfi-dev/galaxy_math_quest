from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil,sys
root=Path(__file__).resolve().parent
def visit(b,width=1024,height=768,run=True):
 p=b.new_page(viewport=dict(width=width,height=height),has_touch=True,is_mobile=width==390,offline=True,reduced_motion='reduce')
 err=[]
 p.on('pageerror',lambda e:err.append(str(e)))
 p.route('**/*',lambda r:r.fulfill(path=root/'KIS-Painted.html',content_type='text/html') if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:3000/kis-painted/',timeout=90000)
 e=p.evaluate
 def shot(name):
  assert not err,err
  p.screenshot(path=root/'tests'/f'{width}-{name}.jpg',quality=89)
 def wait():
  p.wait_for_timeout(235)
  for _ in range(200):
   if e('!rehearsal.engine.walking && !rehearsal.engine.busy'):break
   p.wait_for_timeout(90)
  else:raise AssertionError('stalled')
  p.wait_for_timeout(275)
  assert not err,err
 def show():
  return e('[TS().room,TS().x,TS().y,READ.open,document.body.innerText.slice(-160)]')
 def room(name):
  assert e('TS().room')=='ks_'+name,show()
 def tap(x,y):
  a,b=e('''([x,y])=>{const b=document.querySelector('.rm-stage').getBoundingClientRect();
     return [b.x+x*b.width/2000,b.y+y*b.height/1125]}''',[x,y])
  assert 0<=a<width and 0<=b<height,(x,y,a,b)
  p.touchscreen.tap(a,b)
  wait()
 def button(name):
  p.get_by_role('button',name=name,exact=True).tap(timeout=5000)
  p.wait_for_timeout(330)
 def via(name):
  e('id=>rehearsal.engine.tapSpot(id)',name)
  wait()
 def loaded():
  for _ in range(300):
   if err or e('!!window.breakfastReady'):break
   p.wait_for_timeout(100)
  assert not err,err
  assert e('!!window.breakfastReady')
  p.wait_for_timeout(425)
 loaded()
 def present(name):
  return e("key=>!!document.querySelector('[data-prop='+key+']')",name)
 assert present('bea') and present('fridge') and not present('mustard')
 shot('entry')
 print(width,height,'guest loaded in',show()[0])
 room('mess')
 if not run:return
 def line(fragment):
  assert fragment in e("document.body.innerText"),(fragment,show())
 def dismiss():
  if e('READ.open'):
   p.tap('#cardok')
   p.wait_for_timeout(310)
 assert e('TS().room==="ks_mess" && !rehearsal.engine.walkable(rehearsal.engine.ROOMS.ks_mess,1560,470)')
 assert e('!rehearsal.engine.walkable(rehearsal.engine.ROOMS.ks_mess,440,470)')
 assert e('!rehearsal.engine.walkable(rehearsal.engine.ROOMS.ks_mess,1493,835)')
 for x in [1560,440]:
  tap(x,470)
  room('mess')
  shot('corner-'+str(x))
  print('Rear tap',x,show()[:3])
 for x,dest in [(226,'engine'),(1774,'survey'),(1000,'dock')]:
  tap(x,750 if dest!='dock' else 1040)
  room(dest)
  via(dest+'_mess')
  room('mess')
  print('Exit and return',dest)
 tap(1500,775)
 line('one bite')
 shot('toast')
 button('Look under the table')
 line('sock print')
 dismiss()
 tap(554,300)
 line('jar of mustard')
 assert present('mustard')
 shot('fridge')
 button('No, leave it')
 dismiss()
 assert not e('!!rehearsal.story.taken.mustard')
 tap(556,311)
 button('Yes, take it')
 dismiss()
 assert e('!!rehearsal.story.taken.mustard')
 assert not present('mustard') and e("stationIcons['kis:mustard'].startsWith('data:image/png')")
 shot('taken')
 tap(912,340)
 button('Fish')
 button('Back to the room')
 shot('fish')
 tap(1094,349)
 line('Three dots')
 button('Look underneath')
 line('Bea')
 dismiss()
 tap(1411,270)
 button('Turn the photo')
 line('bent finger')
 button('Back to the room')
 tap(720,290)
 line('Bea dries')
 button('Leave')
 p.reload(timeout=90000)
 loaded()
 room('mess')
 assert e("rehearsal.story.mug==='Fish' && rehearsal.story.taken.mustard && rehearsal.story.aerial")
 assert not present('mustard')
 shot('return')
 p.tap('.deck-zoom:not(#deckMap)')
 p.wait_for_timeout(640)
 shot('zoom')
 print('Breakfast, jar refusal and taking, mug, photo, cook, reload and zoom passed')
 p.close()
def view(which,w=1024,h=768):
 base=root
 p=b.new_page(viewport={'width':w,'height':h},has_touch=True,is_mobile=w==390,offline=True,reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 p.route('**/*',lambda r:r.fulfill(path=base/'KIS-Painted.html',content_type='text/html') if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:3000/kis-painted/?booth='+which,timeout=90000)
 for _ in range(250):
  if errors or p.evaluate('!!window.breakfastReady'):break
  p.wait_for_timeout(80)
 assert not errors,errors
 assert p.evaluate('!!window.breakfastReady')
 p.wait_for_timeout(500)
 p.screenshot(path=base/'tests'/f'{w}-{which}.jpg',quality=94)
 print(which,w,'ready')
 p.close()
if __name__=='__main__':
 if '--compare' in sys.argv:
  with sync_playwright() as pw:
   b=pw.chromium.launch(executable_path=shutil.which('chromium'))
   view('v2')
   view('v1')
   view('v2',390,844)
   b.close()
  sys.exit()

 with sync_playwright() as pw:
  browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
  for w,h in [(1024,768),(768,1024),(390,844)]:
   if '--all' in sys.argv or str(w) in sys.argv or w==1024 and len(sys.argv)==1:
    visit(browser,w,h,run='--view' not in sys.argv)
  browser.close()
