from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p,p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']) as browser:
 page=browser.new_page(offline=True,viewport={'width':1024,'height':768},reduced_motion='no-preference')
 page.set_content(Path('test.html').read_text())
 page.evaluate('''() => {
 const click=q=>document.querySelector(q).click()
 click('[data-token="gold"]')
 click('[data-token="green"]')
 click('[data-key="2"]')
 click('[data-field="total"]')
 click('[data-key="1"]')
 click('[data-key="0"]')
 }''')
 page.screenshot(path='marked.png')
 page.evaluate('''() => {
 document.querySelector('[data-action="check"]').click()
 document.getAnimations().forEach(a=>a.pause())
 }''')
 for ms in [0,240,520,780]:
  page.evaluate("ms=>document.getAnimations().forEach(a=>a.currentTime=ms)",ms)
  page.screenshot(path=f'motion-{ms}.png',clip={'x':265,'y':140,'width':496,'height':230})
 print('Lesson readback')
 print(page.locator('#coach-lesson').aria_snapshot())
