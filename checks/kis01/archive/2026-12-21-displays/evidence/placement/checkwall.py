from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
src=Path(__file__).resolve().parents[4]
out=Path(sys.argv[1])
out.mkdir(exist_ok=True,parents=True)
html=(src/'archive/2026-12-20-bag/KIS-Bag.html').read_text()
artist=next((p for p in (src/'connected').glob('*.js') if 'function exhibitIcon' in p.read_text()),None)
print('artist',artist)
gift=artist.read_text() if artist else '''function exhibitIcon(system,i){return pvArt(system,i,100).replaceAll("pvglow","pGlow"+i).replaceAll("pvgold","pGold"+i).replace('width="100" height="100"','')}'''
html=html.replace('function roomDrawing(id,r) {',(src/'connected/display-walls.js').read_text()+'\n'+gift+'\nfunction roomDrawing(id,r) {').replace("'+out+'</svg>');\n}\nfunction drawFurniture","'+out+displayWall(id)+'</svg>');\n}\nfunction drawFurniture").replace("modal.id='closeLook';","installDisplayWalls(plan);modal.id='closeLook';").replace("return {...rehearsal,story:s};","window.showRoom=id=>{rehearsal.engine.place('ks_'+id,1000,746,'back');connection.arrive('ks_'+id)};return {...rehearsal,story:s};").replace('interact(p){\n   if(!selected',"""interact(p){if(p.id.startsWith('display_')){window.lastDisplay=p.id;return true}
   if(!selected""")
assert 'out+displayWall(id)' in html
with sync_playwright() as runner:
 browser=runner.chromium.launch(executable_path='/usr/bin/chromium')
 p=browser.new_page(viewport={'width':1024,'height':768},has_touch=True)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('**/*',lambda route: route.fulfill(body=html,content_type='text/html') if route.request.resource_type=='document' else route.abort())
 p.goto('http://localhost:7890/test')
 for name in ["Cadet 8","Skip","Later"]:
  p.get_by_role("button",name=name,exact=True).tap(timeout=3500)
  p.wait_for_timeout(300)
 p.wait_for_timeout(780)
 assert not errors,errors
 for _ in range(5):
  if not p.evaluate('READ.open'):break
  p.locator('#cardok').tap(timeout=1600)
  p.wait_for_timeout(380)
 for room in ['shield','nav','power','engine','weapons']:
  p.evaluate('id=>{window.lastDisplay=null;window.showRoom(id)}',room)
  p.wait_for_timeout(380)
  p.screenshot(path=out/(room+'-wide.jpg'),quality=95)
  coords=p.evaluate('''id=>{const s=rehearsal.world.here("display_"+id);const [x,y,u,v]=s.box,b=document.querySelector('.rm-stage').getBoundingClientRect();
  for (const p of rehearsal.world.rooms["ks_"+id].spots) if(s.id!==p.id && p.box[0]<u && p.box[2]>x && p.box[1]<v && p.box[3]>y) throw Error(p.id)
  return [Math.round(b.left+(x+u)/4000*b.width),Math.round(b.top+(y+v)/2250*b.height)]}''',room)
  p.touchscreen.tap(*coords)
  for _ in range(45):
   p.wait_for_timeout(100)
   if p.evaluate("window.lastDisplay!==null"): break
  assert p.evaluate("window.lastDisplay!==null"),[errors,p.evaluate("[TS().room,TS().x,TS().y]")]
  print(room,coords,p.evaluate('[window.lastDisplay,TS().x,TS().y,TS().face]'),flush=True)
  p.wait_for_timeout(100)
  p.screenshot(path=out/(room+'.jpg'),quality=95)
  assert not errors, errors
 browser.close()
