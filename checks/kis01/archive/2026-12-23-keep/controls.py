"""Read the guest's visible controls before the first find."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import subprocess
root = Path(__file__).resolve().parent
guest = subprocess.check_output(['git','show','bb59f3574b673799dc207798e59fab906b22fd36:docs/kis-dev/index.html'],cwd=root)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    p = browser.new_page(viewport={'width':1024,'height':768}, has_touch=True, offline=True)
    p.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html') if r.request.url=='https://k.test/' else r.abort())
    p.goto('https://k.test/',timeout=90000)
    for label in ['Cadet 1','Skip','Later']:
        p.get_by_role('button',name=label,exact=True).tap()
        p.wait_for_timeout(650)
    for control in ['#acts','#moreBtn','#moreBtn','#deckMap']:
        p.locator(control).tap(timeout=6500)
        p.wait_for_timeout(550)
        print(control, ' '.join(p.locator('body').inner_text().split())[:750])
        if control=='#acts':
            print('Action prompt', p.locator('#cmd').get_attribute('placeholder'))
        if control=='#deckMap':
            p.screenshot(path=root/'guest'/'initial-map.jpg')
    browser.close()
