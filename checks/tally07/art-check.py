"""Tally art smoke test. Run with Python Playwright and Chromium from a local repository root."""
import os, sys, json
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(sys.argv[1] if len(sys.argv)>1 else 'docs').resolve()
art=root/'rooms/img/tally'
test=Path(__file__).resolve().parent
after=json.loads((test/'table-tests/after.json').read_text())
base=Path(os.environ.get('GMQ_IMAGES',root/'rooms/img'))
def run():
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
  t=browser.new_page(viewport={'width':1024,'height':768},device_scale_factor=0.72,has_touch=True)
  t.set_default_timeout(6500)
  errors=[]
  def route(r):
   req=r.request
   name=req.url.partition('?')[0].split('/')[-1]
   if req.resource_type=='document':
    r.fulfill(path=root/'tally-demo/index.html',content_type='text/html')
    return
   if '/img/tally/' in req.url:
    f=art/name
    if not f.is_file():errors.append('missing '+name)
   else:
    f=base/name
    if not f.is_file() and f.suffix=='.webp':
     for ext in ['.png','.jpg']:
      if f.with_suffix(ext).exists():f=f.with_suffix(ext);break
    if not f.is_file() and f.suffix=='.jpg':f=f.with_suffix('.webp')
   if f.is_file():r.fulfill(path=f)
   else:r.abort()
  t.route('**/*',route)
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.add_init_script("window.GMQ_NO_CARDPOP=true;Object.assign(localStorage,"+json.dumps(after)+")")
  t.goto('http://localhost:8456/tally-demo/')
  t.wait_for_timeout(750)
  ev=t.evaluate
  def tap(s):t.locator(s).first.tap()
  def shot(name):
   if os.environ.get('GMQ_SHOTS'):
    t.wait_for_timeout(200)
    t.screenshot(path='tally-'+name+'.png')
  def place(room):
   ev("""room=>{tjClose();closeToy();TALLY.api.place(room,970,836,'left');tLight();TALLY.api.refresh();READ.on=false}""",room)
   t.wait_for_timeout(350)
  try:
   if t.get_by_role('button',name='OK',exact=True).count():t.get_by_role('button',name='OK',exact=True).first.tap()
   place('common')
   t.wait_for_function("TALLY.api.roomEls.common.querySelector('.bg.lit').naturalWidth>1")
   print('Visible missing',ev("Array.from(document.images).filter(i=>!i.naturalWidth&&i.getBoundingClientRect().width>0).slice(0,8).map(i=>i.src.slice(-50))"))
   shot('room')
   print('common',ev("TALLY.api.roomEls.common.querySelector('.bg.lit').src"))
   assert ev("TALLY.api.roomEls.common.querySelector('.bg.lit').src.includes('common-room-crew')")
   ev('tSpot("cardTable")')
   t.wait_for_function("document.getElementById('tRoomScene')?.naturalWidth>1")
   shot('table')
   for key in ('ravi','ada','teo'):
    tap('[data-chair='+key+']')
    t.wait_for_function("document.getElementById('portrait08')?.height>300")
    assert ev("document.getElementById('portrait08').dataset.pose==='talk'")
    assert ev("document.getElementById('portrait08').getBoundingClientRect().bottom <= document.querySelector('.tSeats').getBoundingClientRect().top+1")
    shot(key)
    tap('#duel07')
    t.wait_for_function("document.getElementById('portrait08')?.height>300")
    assert ev("document.getElementById('portrait08').dataset.pose==='cards'")
    assert ev("document.getElementById('portrait08').getBoundingClientRect().bottom <= document.querySelector('.tSeats').getBoundingClientRect().top+1")
    shot(key+'-cards')
    tap('#back07')
   for key in ('ravi','ada','teo'):
    for pose in ('front','left','right','back','talk','cards'):
     ev('''([key,pose])=>{const c=document.createElement('canvas');c.style.position='fixed';c.id='inspect08';c.hidden=true;document.body.appendChild(c);tPose08(c,key,pose)}''',[key,pose])
     t.wait_for_function("document.querySelector('#inspect08').height>300")
     size=ev("()=>{const c=document.querySelector('#inspect08');c.remove();return [c.width,c.height]}")
     assert 150<=size[0]<682 and 600<=size[1]<1024,(key,pose,size)
   print('all 18 poses, table, talking and seated poses passed')
   ev("""()=>{delete TJ().done.launch;tLight();TALLY.api.refresh()}""")
   assert ev("!TALLY.api.roomEls.common.querySelector('.bg.lit').src.includes('common-room-crew')")
   place('entry')
   shot('entry')
   x,y=ev("()=>{const box=TALLY.api.roomEls.entry.getBoundingClientRect();return [box.left+box.width*424/2000,box.top+box.height*310/1125]}")
   t.touchscreen.tap(x,y)
   t.wait_for_function("document.querySelector('.photo08 img')?.naturalWidth>1")
   shot('crew')
   tap('#tjleave')
   ev("tSpot('rightFrame')")
   assert not ev("!!document.querySelector('.photo08')")
   print('two frames passed')
   place('observatory')
   ev("tSpot('telescope')")
   seen=set()
   tap('#panLeft')
   assert ev("document.querySelector('#view08').src.includes('08-ice-A')")
   tap('#panRight')
   for i in range(8):
    for z in range(3):
     t.wait_for_function("document.querySelector('#view08')?.naturalWidth>1")
     url=ev("document.querySelector('#view08').src")
     assert ('sky-%02d-'%(i+1)) in url and url.endswith('-'+'ABC'[z]+'.webp'), url
     seen.add(url)
     if i==2 or i==5 and z==2:shot('sky%d%d'%(i,z))
     if z<2:tap('#magnify')
    assert t.locator('#magnify').is_disabled()
    tap('#field08')
    assert t.locator('.square08').count()==1
    tap('#field08')
    tap('#less08');tap('#less08')
    assert t.locator('#less08').is_disabled()
    tap('#panRight')
   assert len(seen)==24
   tap('#tjleave')
   print('all 24 sky files, pan, zoom bounds and square views passed')
   place('hangar')
   ev("TJ().report=true;delete TJ().course;delete TJ().flight;tCourse()")
   assert t.locator('.coursePick image').count()==3
   shot('course')
   for k in (0,1):
    tap('#plot'+str(k))
    assert not ev('!!TJ().course')
   tap('#plot2')
   assert ev('!!TJ().course')
   print('three-way course check passed')
   assert not errors,errors
  except Exception:
   print('errors',errors,ev('document.body.innerText.slice(-370)'))
   shot('problem')
   raise
  finally:browser.close()
if __name__=='__main__':run()
