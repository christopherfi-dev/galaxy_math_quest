"""Collect the shared surfaces in a new, disposable guest. No teacher tools."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil,sys
out=Path(__file__).resolve().parent
guest=out.parent/'2026-12-21-first-paint/KIS-Cadet.html'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=b.new_page(viewport=dict(width=1024,height=768),has_touch=True,offline=True)
    p.set_default_timeout(16000)
    p.route('**/*',lambda r:r.fulfill(path=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8315/kis-dev/',timeout=90000)
    def tap(label):
        p.get_by_role('button',name=label,exact=True).tap()
        p.wait_for_timeout(350)
    def note(k):
        p.wait_for_timeout(350)
        print(k,' | '.join(p.locator('body').inner_text().splitlines()),flush=True)
        p.screenshot(path=out/('menu-'+k+'.jpg'),quality=85)
    def dismiss():
        for _ in range(6):
            if not p.evaluate('READ.open'):return
            p.tap('#cardok');p.wait_for_timeout(360)
    tap('Cadet 4');tap('Skip');tap('Later')
    dismiss()
    p.tap('#acts')
    note('actions')
    p.tap('#moreBtn')
    note('more')
    for name in ('mission','words','ship'):
        choice=p.locator('#m_'+name)
        if not choice.is_visible():p.tap('#moreBtn')
        if choice.is_visible():
            choice.tap(); note(name)
            if choice.is_visible(): choice.tap()
    if not p.locator('#packBtn').is_visible():p.tap('#moreBtn')
    p.tap('#packBtn')
    note('bag')
    b.close()
