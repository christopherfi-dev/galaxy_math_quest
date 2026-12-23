"""Browser checks of the separate Tess trial, with synthetic storage only."""
from pathlib import Path
import sys,shutil
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
out=here/('checked' if '--final' in sys.argv else 'first')
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':768,'height':1024},is_mobile=True,has_touch=True,offline=True)
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 p.route('**/*',lambda r:r.fulfill(path=here/'Tess.html') if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:8964/galaxy_math_quest/kis-dev/tess/',timeout=90000)
 p.set_default_timeout(12000)
 e=p.evaluate
 def shot(name):
  p.screenshot(path=out/(name+'.jpg'),quality=85)
  assert not errors,errors
 def tap(*labels):
  for text in labels:
   e("if(READ.open){clearTimeout(READ.tm);document.getElementById('cardok').disabled=false}")
   print(text,flush=True)
   p.get_by_role('button',name=text,exact=True).last.tap()
   p.wait_for_timeout(160)
 def talk():
  p.locator('.room.on .mate:visible').first.tap(force=True)
  p.wait_for_selector('[data-tb]:visible')
 def reload():
  p.reload(timeout=90000);p.wait_for_timeout(900)
 def layout(tag):
  for w,h in ((768,1024),(1024,704),(390,614),(320,533)):
   p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(160)
   shot(tag+str(w))
   ok=e("""()=>{
    const buttons=[...document.querySelectorAll('#card [data-tb]')];
    return buttons.filter(b=>b.innerText.startsWith('Goodbye')).length===1&&buttons.every(b=>{
      let r=b.getBoundingClientRect();
      return r.left>=0&&r.top>=0&&r.bottom<=innerHeight&&r.right<=innerWidth+1&&r.height>=44&&b.scrollWidth<=b.clientWidth+1&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))});
   }""")
   assert ok,(tag,w,h,p.locator('#card').inner_text())
  p.set_viewport_size({'width':1024,'height':768});p.wait_for_timeout(280)
 def walk(id):
  e('id=>rehearsal.engine.tapSpot(id)',id);p.wait_for_timeout(600)
  for _ in range(180):
   if e('!rehearsal.engine.walking&&!rehearsal.engine.busy'):break
   p.wait_for_timeout(100)
  p.wait_for_timeout(600)
  if id in ('dock_tunnel','tunnel_store'):
   tap('Go down' if id=='dock_tunnel' else 'Follow the tracks')
   p.wait_for_function('room=>rehearsal.story.room===room',arg=id.split('_')[1])
   p.wait_for_timeout(900)
  assert e('rehearsal.story.room')==id.split('_')[1]
  print(id,e('rehearsal.story.room'))
 p.wait_for_timeout(850)
 shot('start')
 talk();layout('hello')
 tap('Yes! What do I do?','Wait… maybe we should go all the way to one?', "Let's try it.",'(Open the curtain.)','Did you build it?','Can you see it?','What are the taps for?','Five, four, three, two…','One.',"Let's do it Milo's way instead.")
 shot('role')
 tap('Goodbye')
 reload();talk();shot('menu')
 tap("What's that noise in the pipe?",'How many feet has it got?','I can only hear one.',"What's it doing in the quiet bit?",'(Listen to the pipe.)','One foot and one paw!',"That's the same noise!",'Goodbye')
 reload();talk();tap("Let's play spaceships!")
 assert "I'll be Milo" in p.inner_text('#card')
 shot('remember')
 tap('Five, four, three…','You have to tell him.','Say you miss him.','Goodbye')
 talk();layout('topics')
 tap('What about the monster?')
 assert "one boot and one sock" in p.inner_text('#card')
 tap("It isn't a monster. It's a person!",'Did it laugh at your jokes?','(Knock on the pipe.)',"It thinks we're toast!","I'll go and see who it is.",'Goodbye')
 talk();tap("Is Milo's letter finished?",'Goodbye, Tess.','Goodbye')
 talk();tap('Can we fly again?','To the moon!','One!','Climb!','Goodbye')
 reload();talk();tap('Can we fly again?')
 shot('moon')
 tap('Grab my hand!','Goodbye')
 assert e("rehearsal.story.tess.lastTrip===126&&rehearsal.story.tess.draft===57&&rehearsal.story.tess.errand===33")
 walk('store_tunnel');walk('tunnel_dock');walk('dock_mess');talk();shot('lou')
 tap('That was me and Tess.','Goodbye')
 walk('mess_dock');walk('dock_tunnel');walk('tunnel_store')
 talk();shot('report')
 tap('Goodbye');talk();shot('letter');tap('Goodbye');talk();shot('pending')
 tap('About Lou…',"Two feet and one boot. It's Lou!",'Goodbye')
 talk();tap('Any news from Milo?','What does it say?','Goodbye')
 assert e("rehearsal.story.tess.knowsLou&&rehearsal.story.tess.letter==='read'")
 print('PASS independent saves, reloads, moon, Lou, letter')
 assert not errors,errors
 b.close()
