from pathlib import Path
from playwright.sync_api import sync_playwright
import json
base=Path('/workspace/quest/checks/kis01/connected')
css=(base/'chance-lesson.css').read_text()+(base/'coach.css').read_text()
js=(base/'chance-lesson.js').read_text()
html='''<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><style>
body{margin:0}
'''+css+'''</style>
<dialog id="coach" data-stage="lesson">
<div class="rae-head"><img alt=""><div><span>Coach Rae</span><h2 id="coach-title">Shield challenge</h2></div><button type="button" data-coach="later">Later</button></div><section id="coach-lesson"></section></dialog>
<script>
const challenge = (function(document) {
'''+js+'''
return mountChanceLesson
})({});
const dialog = document.getElementById('coach'), section=document.getElementById('coach-lesson');
dialog.showModal()
function start(arr=[2,4,2,2]){
 window.outcomes=[]
 challenge(section,Object.freeze(arr),()=>outcomes.push('success'),()=>outcomes.push('leave'))
}
start()
</script>'''
Path('test.html').write_text(html)
with sync_playwright() as play, play.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']) as browser:
 ctx=browser.new_context(has_touch=True,is_mobile=True,offline=True,reduced_motion='reduce')
 page=ctx.new_page()
 page.set_default_timeout(3000)
 page.on('pageerror',lambda e:print(e))
 page.set_content(html)
 def data(k,v):return page.locator(f'[data-{k}="{v}"]')
 def tap(*seq):
  for a in seq:
   kind='field' if a in ['gold','total','percent'] else 'key' if a.isdigit() else 'action'
   data(kind,a).tap()
 def snap(w,h,phase):
  metrics=page.evaluate('''()=>{
   const d=document.querySelector("#coach");
   const all=[...d.querySelectorAll("button")].filter(b=>b.offsetWidth).map(b=>b.getBoundingClientRect());
   const tray=[...d.querySelectorAll("[data-token]")].filter(b=>b.offsetWidth).map(b=>b.getBoundingClientRect());
   return {w: d.scrollWidth-d.clientWidth, h:d.scrollHeight-d.clientHeight, min:Math.min(...all.flatMap(b=>[b.width,b.height])),
     rows: new Set(tray.map(t=>t.y)).size,
     overlaps:all.filter((b,i)=>all.some((c,j)=>i<j && c.y<b.bottom && b.y<c.bottom && c.x<b.right && b.x<c.right)).length,
     textGap:+(document.querySelector('.chance-tray').getBoundingClientRect().y-document.querySelector('.chance-story').getBoundingClientRect().bottom).toFixed(1),movement:document.getAnimations().length};
  }''')
  print(w,h,phase,metrics,flush=True)
  page.screenshot(path=f'{w}-{h}-{phase}.png')
  assert metrics['rows']==2 and metrics['min']>=44 and metrics['movement']==0 and metrics['w']==metrics['h']==metrics['overlaps']==0
 for w,h in [(390,615),(320,568),(1024,768),(568,320),(844,390),(390,844),(768,1024)]:
  page.set_viewport_size({'width':w,'height':h})
  page.evaluate('start()')
  assert page.locator('[data-token]').count()==10
  assert data('token','gold').count()==2
  assert '20%' not in page.locator('body').inner_text()
  snap(w,h,'fraction')
  data('token','gold').first.tap()
  assert data('token','gold').first.get_attribute('aria-pressed')=='true'
  tap('gold','2','total','1','0','check')
  assert data('step','example').count()==1 and data('token','gold').count()==2 and data('token','red').count()==2
  assert '20%' in page.locator('body').inner_text() and '40%' not in page.locator('body').inner_text()
  assert 'token' not in page.locator('body').aria_snapshot().lower()
  snap(w,h,'example')
  tap('turn')
  assert page.locator('[data-step="percent"]').count()==1
  assert data('token','gold').count()==4
  assert page.locator('[data-changed]').count()==2
  assert '20%' in page.locator('.chance-equation').inner_text()
  assert '40%' not in page.locator('body').inner_text()
  snap(w,h,'percent')
  tap('hint')
  snap(w,h,'hint')
  tap('4','0','check','check','leave')
  assert page.evaluate('outcomes')==['success']
 for arr in [[2,4,2,2],[1,6,2,1],[1,3,2,4],[2,0,2,6],[1,0,0,9]]:
  page.set_viewport_size({'width':390,'height':844})
  page.evaluate('arr=>start(arr)',arr)
  assert [data('token',c).count() for c in ['red','green','blue','gold']]==arr
  tap('check','hint','0','check','total','1','0','check')
  assert page.locator('[data-step="fraction"]').count()==1
  assert page.evaluate('outcomes')==[]
  tap(str(arr[3]),'total','9','check')
  assert page.locator('[data-step="fraction"]').count()==1
  tap('1','0','check','turn','hint','check','1','9','erase','0','check')
  assert page.locator('[data-step="percent"]').count()==1
  assert page.locator('[data-changed]').count()==arr[0]
  assert data('token','gold').count()==arr[0]+arr[3]
  assert page.evaluate('outcomes')==[]
  tap(*str((arr[3]+arr[0])*10),'check','check')
  assert page.evaluate('outcomes')==['success']
  page.evaluate('arr=>start(arr)',arr)
  tap(str(arr[3]),'total','1','0','check','leave','leave')
  assert page.evaluate('outcomes')==['leave']
 print('Pass')
