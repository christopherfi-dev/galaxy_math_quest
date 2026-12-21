from playwright.sync_api import sync_playwright
from pathlib import Path
import re
out=Path('/workspace/coach-test')
root=Path('/workspace/quest/checks/kis01/connected')
t=(root.parent/'archive/2026-12-21-display-guide/KIS-Displays.html').read_text()
constants=t[t.index("const PVER = "):t.index('/* THE BAG OF 10.')]
portrait=re.search('"cadet_6_front":"([^"]+)',t)[1]
html='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+(root/'coach.css').read_text()+(root/'chance-lesson.css').read_text()+'</style>'+''.join(re.findall(r'<style>.*?</style>',t,re.S)[:5])+'<body><script>let roomArt={cadet_6_front:"'+portrait+'"};'+constants+(root/'exhibit.js').read_text()+(root/'coach.js').read_text()+(root/'chance-lesson.js').read_text()+'''let s;
function start(red=2){s={bag:[red,6-red,2,2],boosted:false,canBoost:true,choice:null,added:false,ship:'Vivid Nova',count:0}}
let api={state:()=>s,boost:()=>{s.boosted=true;s.canBoost=false;s.changed=s.bag[0];s.originalBag=s.bag.slice();s.bag[3]+=s.bag[0];s.bag[0]=0},choose:how=>s.choice={how,i:how==='safe'?1:3},add:()=>{s.added=true;s.count++}};
</script>'''
(out/'sample.html').write_text(html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium')
 page=b.new_page(has_touch=True,reduced_motion="reduce")
 page.set_default_timeout(2000)
 page.on('pageerror',lambda err: print('ERROR',err))
 page.set_content(html)
 def action(name):page.locator(f'[data-coach="{name}"]').tap()
 def stat(name):
  box=page.locator('#coach')
  print(name,box.evaluate('''a=>[a.dataset.stage,a.scrollWidth-a.clientWidth,a.scrollHeight-a.clientHeight,a.offsetHeight]'''))
  page.screenshot(path=out/f'{name}-{w}.png')
 def esc():
  page.keyboard.press('Escape')
  page.locator('#coach').wait_for(state='detached')
 for w,h in [(390,660),(320,568),(768,1024),(1024,768),(675,475),(1440,960)]:
  print(w,h)
  page.set_viewport_size(dict(width=w,height=h))
  page.evaluate('start();showCoach(api)')
  stat('start')
  page.locator('[data-shield="2"]').tap()
  stat('preview')
  old=page.locator(".rae-tokens span").evaluate_all("els=>els.map(el=>el.dataset.token)")
  action('challenge')
  stat('challenge')
  def key(q):page.locator(q).tap()
  def digit(n):key(f'[data-key="{n}"]')
  digit(2)
  key('[data-field=total]')
  digit(1);digit(0)
  key('[data-action=check]')
  digit(4);digit(0)
  key('[data-action=check]')
  stat('boost')
  new=page.locator(".rae-tokens span").evaluate_all("els=>els.map(el=>el.dataset.token)")
  assert new==["3" if token=="0" else token for token in old]
  action('draw')
  stat('draw')
  esc()
  page.evaluate('showCoach(api)')
  action('add')
  stat('add')
  action('done')
  page.locator('#coach').wait_for(state='detached')
  page.evaluate('showCoach(api)')
  assert page.locator('#coach').get_attribute('data-stage')=='added'
  esc()
  page.evaluate('start(1);showCoach(api)')
  assert '1 red token' in page.locator('.rae-try').inner_text()
  action('safe')
  assert 'Standard Shield' in page.locator('.rae-result').inner_text()
  esc()
 b.close()
