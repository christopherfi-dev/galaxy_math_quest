from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page(is_mobile=True,has_touch=True,viewport={'width':390,'height':844})
 import base64,re
 html=Path('trial.html').read_text()
 for img in re.findall('src="(.*?)"',html):
  html=html.replace(img, 'data:image/'+Path(img).suffix[1:]+';base64,'+base64.b64encode(Path(img).read_bytes()).decode())
 t.set_content(html)
 t.screenshot(path='reader.png')
 print(t.locator('h2').evaluate_all('hs=>hs.map(h=>h.id)'))
 assert t.evaluate('[...document.images].every(i=>i.naturalWidth>0)')
 for w in [320,390,430]:
  t.set_viewport_size(dict(width=w,height=844))
  assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
 links=t.locator('strong a')
 for l in links.all():
  h=l.get_attribute('href')
  assert t.locator(f"[id='{h[1:]}']").count()==1
  l.tap(timeout=1500)
  assert t.url.endswith(h)
 print(links.count(),'taps verified')
 b.close()
