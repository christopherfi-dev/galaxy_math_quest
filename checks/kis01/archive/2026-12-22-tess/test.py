"""Offline synthetic checks of the actual Tess guest. No live students or saves."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
out=here/'checked'
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':768,'height':1024},is_mobile=True,has_touch=True,offline=True)
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 p.route('**/*',lambda r:r.fulfill(path=here/'Tess.html') if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:8964/galaxy_math_quest/kis-dev/tess/',timeout=90000)
 p.set_default_timeout(25000)
 e=p.evaluate
 def shot(name):
  p.screenshot(path=out/(name+'.jpg'),quality=86)
  assert not errors,errors
 def tap(text):
  # Only speed up the synthetic route, after regular delay checks by the players.
  e("if(READ.open){clearTimeout(READ.tm);document.getElementById('cardok').disabled=false}")
  print(text,flush=True)
  p.get_by_role("button",name=text,exact=True).last.tap()
  p.wait_for_timeout(220)
 def talk():
  p.locator('.room.on .mate:visible').first.tap(force=True)
  p.wait_for_selector('[data-tb]:visible')
 def reload():
  p.reload(timeout=90000);p.wait_for_timeout(800)
 def layout(tag):
  for w,h in ((768,1024),(1024,768),(390,650),(320,533)):
   p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(360)
   shot(tag+str(w))
   assert e("""[...document.querySelectorAll('#card [data-tb]')].every(b=>{let r=b.getBoundingClientRect();return r.left>=0&&r.top>=0&&r.bottom<=innerHeight&&r.right<=innerWidth+1&&b.scrollWidth<=b.clientWidth+1})""")
  p.set_viewport_size({'width':1024,'height':768});p.wait_for_timeout(300)
 p.wait_for_timeout(800)
 shot('start')
 assert 'Tess' in p.inner_text('#nextLead')
 p.tap('#deckMap')
 p.wait_for_timeout(300);shot('map');p.tap('#stationMap button');p.wait_for_timeout(400)
 print(e('[rehearsal.story.room,S.tally.room,Object.keys(localStorage)]'))
 talk();layout('hello')
 tap('What are you making?');tap('Show me how to fold it.');tap('Use the torn bit for a tail.')
 tap('A tail light.');tap('It needs a name.');tap('Little Comet');tap('Keep the paper ship');shot('kept')
 tap('Goodbye');p.tap('#packBtn');p.tap('[data-inv="kis:paperShip"]');shot('bag')
 p.tap('[data-iv="use"]');tap('Close')
 reload()
 talk();shot('return');tap('Why stop at two?');tap('That happened to me too.');tap('I hid.');tap('Can I sit beside you?');tap('Goodbye')
 reload();talk();tap('Yes, let’s carry on.');tap('Say it with me.');tap('Who should listen?');tap('Just us.');tap('I’ll wave.')
 tap('Let’s count down.');tap('Give Tess a moment.');tap('Let’s count down.');tap('Wave and say “Lift off!”');shot('quiet')
 tap('Goodbye');talk();shot('memory');tap('What went CLUNK?');tap('Is it just an echo?');tap('Make a silly noise.');tap('Tap on the pipe.');tap('Save me some toast.');tap('I’ll tell Lou.');tap('Goodbye')
 shot('promise')
 assert 'Lou' in p.inner_text('#nextLead')
 print(e('rehearsal.story.tess'))
 assert e("rehearsal.story.tess.flight==='quiet'&&invAll().filter(x=>x.id==='kis:paperShip').length===1")
 def walk(id):
  e('id=>rehearsal.engine.tapSpot(id)',id);p.wait_for_timeout(600)

  for _ in range(180):
   if e('!rehearsal.engine.walking&&!rehearsal.engine.busy'):break
   p.wait_for_timeout(100)
  p.wait_for_timeout(600)
  print(id,e('rehearsal.story.room'))
 walk('store_tunnel');walk('tunnel_dock');walk('dock_mess');talk();shot('lou')
 assert 'flight' not in p.locator('#card').inner_text()
 tap('Tess and I made a code.');shot('reply');tap('Goodbye')
 assert e('rehearsal.story.tess.louReply')
 e('localStorage.clear();sessionStorage.clear()')
 reload();talk();tap('Why stop at two?');tap('Want to practise?');tap('It’s your turn.');tap('Would you like Lou to listen?');tap('I’ll tap twice.');tap('Let’s count down.');tap('Tap twice.');shot('crew')
 tap('Goodbye');talk();tap('Where shall we go next?');tap('Under the ocean.');tap('Wave to the whale.');tap('In the bath.');tap('Goodbye')
 assert e("rehearsal.story.tess.flight==='crew'&&rehearsal.story.tess.place==='the ocean'")
 assert not errors,errors
 print('PASS')
