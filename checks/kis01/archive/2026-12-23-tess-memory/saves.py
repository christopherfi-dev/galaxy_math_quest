"""Upgrade the actual old guest offline, then exercise the new ship and boot paths."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil
here=Path(__file__).resolve().parent
out=here/'checked'
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':820,'height':1180},is_mobile=True,has_touch=True,offline=True)
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 html=here.parent/'2026-12-22-tess/Tess.html'
 p.route('**/*',lambda r:r.fulfill(path=html) if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:8964/galaxy_math_quest/kis-dev/tess/',timeout=90000)
 p.set_default_timeout(14000)
 e=p.evaluate
 def shot(name):
  p.screenshot(path=out/(name+'.jpg'),quality=86)
  assert not errors,errors
 def tap(*labels):
  for text in labels:
   e("if(READ.open){clearTimeout(READ.tm);document.getElementById('cardok').disabled=false}")
   p.get_by_role('button',name=text,exact=True).last.tap()
   p.wait_for_timeout(180)
 def talk():
  p.locator('.room.on .mate:visible').first.tap(force=True)
  p.wait_for_selector('[data-tb]:visible')
 def reload():
  p.reload(timeout=90000);p.wait_for_timeout(850)
 p.wait_for_timeout(850)
 talk();tap('What are you making?','Show me how to fold it.','Use the torn bit for a tail.',
     'A tail light.','It needs a name.','Little Comet','Keep the paper ship','Goodbye')
 talk();tap('Why stop at two?','That happened to me too.','I hid.','Can I sit beside you?','Goodbye')
 print('Old guest',e('rehearsal.story.tess'))
 e("""()=>{
   localStorage.setItem('kis-cadet-story-01','untouched');
   S.done.grid=true;
   const cid=GMQCards.starterNext(rnd(2147483647),S.cards,GMQCards.starter().size-S.cards.length,11);
   const c=GMQCards.record(cid,'Synthetic',{st:1,task:'grid'});delete c.unseen;
   S.cards.push(c);save();
 }""")
 before=e('S.cards')
 html=here/'Tess.html'
 reload()
 talk();shot('upgrade')
 assert 'Tess' in p.inner_text('#card')
 tap('Goodbye')
 p.tap('#packBtn');p.tap('[data-inv="kis:paperShip"]');shot('old-ship')
 assert e("invAll().filter(x=>x.id==='kis:paperShip'&&x.name==='Little Comet'&&x.look.includes('tail')).length===1")
 print('PASS saved ship, name and tail light')
 # Prepare synthetic bookmarks immediately after the reply, before a boot change.
 e("""()=>{let s=rehearsal.story;s.boot='found';s.tess={version:3,met:true,letter:'read',flight:'one',count:21,pipe:28};kisTab.store('kis-tess-story-01',JSON.stringify(s))}""")
 reload();talk();tap('What about the monster?');shot('both-boots')
 tap("That's Lou! Lou's got both boots now!",'Goodbye')
 talk();tap('For me? Tell him thank you!','Goodbye')
 talk();tap('Star Duck.','Goodbye')
 reload();talk();shot('named')
 assert e("invAll().filter(x=>x.id==='kis:paperShip'&&x.name==='Star Duck'&&x.look.includes('Milo')).length===1")
 assert e("localStorage.getItem('kis-cadet-story-01')==='untouched'&&S.done.grid") and before==e('S.cards')
 assert not errors,errors
 print('PASS both boots, interrupted name, reload, original card and task untouched, separate storage')
 b.close()
