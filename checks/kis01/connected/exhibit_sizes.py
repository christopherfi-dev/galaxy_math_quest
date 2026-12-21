from playwright.sync_api import sync_playwright
from pathlib import Path
import re
import sys
root=Path(__file__).resolve().parent
out=Path(sys.argv[1])
out.mkdir(exist_ok=True,parents=True)
t=Path(sys.argv[2]).read_text()
constants=t[t.index("const PVER = "):t.index('/* THE BAG OF 10.')]
html='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+(root/'exhibit.css').read_text()+'</style>'+''.join(re.findall(r'<style>.*?</style>',t,re.S)[:5])+'<body><script>'+constants+';const shieldCourse={state:()=>({})};'+(root/'exhibit.js').read_text()+'</script>'
(out/'exhibit-test.html').write_text(html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium')
 page=b.new_page(has_touch=True,reduced_motion="reduce")
 page.on('pageerror',lambda err: print('ERROR',err))
 page.set_content(html)
 for w,h in [(320,568),(390,660),(768,1024),(1024,768),(675,475)]:
  page.set_viewport_size(dict(width=w,height=h))
  for family in page.evaluate("Object.keys(PVER)"):
   page.evaluate('showExhibit',family)
   assert page.get_by_role('button',name='Back to bay',exact=True).is_visible()
   cards=page.locator('#exhibit [data-variant]')
   assert cards.count()==4
   page.screenshot(path=out/f'{family}-{w}.png')
   def stats():
    return page.locator('#exhibit').evaluate('''el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,Math.max(...Array.from(el.querySelectorAll('strong, .ex-stats, .ex-key, button, .ex-rule')).map(a=>a.scrollWidth-a.clientWidth)),el.offsetHeight]''')
   dims=[stats()]
   for i in [1,2,0,3]:
    cards.nth(i).tap(timeout=2000)
    assert cards.nth(i).get_attribute('aria-pressed')=='true'
    dims.append(stats())
   rule=page.locator('#exhibit .ex-rule')
   previous=page.locator('.ex-read').inner_text()
   rule.tap()
   assert ('three Shield tasks' if family=='Shield' else 'compare them here') in page.locator('.ex-read').inner_text()
   dims.append(stats())
   if family=='Shield':page.screenshot(path=out/f'rule-{w}.png')
   rule.tap()
   assert page.locator('.ex-read').inner_text()==previous
   rule.tap()
   cards.nth(0).tap()
   assert rule.get_attribute('aria-expanded')=='false'
   assert 'three Shield tasks' not in page.locator('.ex-read').inner_text()
   print(w,family,max(a[0] for a in dims),max(a[1] for a in dims),max(a[2] for a in dims),dims[0][-1])
   if family=='Navigation':
    page.screenshot(path=out/f'{family}-{w}-selected.png')
    page.keyboard.press("Escape")
   else: page.get_by_role('button',name='Back to bay',exact=True).tap()
   page.locator('#exhibit').wait_for(state='detached',timeout=2000)
 b.close()
