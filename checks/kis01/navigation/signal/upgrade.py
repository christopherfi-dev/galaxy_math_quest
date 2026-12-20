"""Replay the owner's (8, 3) case on the old game. Keep this browser for the upgrade."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,shutil
out=Path(sys.argv[1])
(out/'before').mkdir(exist_ok=True)
old=Path(__file__).resolve().parents[2]/'archive/2026-12-20-missing/Scout-Missing.html'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=b.new_page(viewport={'width':390,'height':614},is_mobile=True,has_touch=True,offline=True,reduced_motion='reduce')
    build=old
    p.route('**/*',lambda r:r.fulfill(path=build,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.set_default_timeout(6500)
    p.goto('http://localhost:8921/signal/')
    def shot(label):p.screenshot(path=out/(label+'.jpg'),quality=90)
    def tap(key):p.locator(f'[data-sig="{key}"]').tap()
    def point(x,y):p.locator(f'[data-point="{x},{y}"]').tap()
    tap('open');point(8,3);tap('value-8');tap('value-3');tap('check')
    p.evaluate('window.scrollTo(0,document.documentElement.scrollHeight)')
    shot('before/matched-pair')
    print('Prior mark, entered numbers, feedback and scroll',p.evaluate('[model.marks.at(-1),model.entry,document.querySelector(".sigNotice").innerText,scrollY]'))
    if '--prior' in sys.argv:
        b.close()
        sys.exit(0)
    build=out/'Signal.html'
    p.reload()
    shot('short-intro')
    assert p.evaluate('model.previous.mark.join()==="8,3"&&model.previous.entry.join()==="8,3"')
    def view(tag):
        shot('short-'+tag)
        assert p.evaluate('document.documentElement.scrollHeight<=innerHeight+1 && document.documentElement.scrollWidth<=innerWidth'),(tag,p.evaluate('[document.documentElement.scrollHeight,scrollY]'))
    tap('open');view('start')
    point(8,3);view('miss')
    assert 'Look for 3 across' in p.locator('.sigTip').inner_text()
    point(3,0);view('column')
    point(3,3);view('high')
    point(3,2);view('right')
    tap('next');view('next')
    tap('help');view('hint')
    p.reload()
    assert p.evaluate('model.stops[0].join()==="3,2" && model.helps.length===1')
    print('PASS upgrade from matching pair mistake, no scroll on wrong or successful touch, then reload')
    b.close()

# Complete the four-photo version Marc played and reopen the exact save in
# the new practice. A completed map should never ask the opening question.
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    build=old.parent.parent/'2026-12-20-plot/Scout-Trail.html'
    p=b.new_page(viewport={'width':390,'height':614},is_mobile=True,has_touch=True,offline=True)
    p.route('**/*',lambda r:r.fulfill(path=build,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.set_default_timeout(6500)
    p.goto('http://localhost:8921/signal/')
    tap('open')
    for i,(x,y) in enumerate([(3,2),(8,3),(4,6),(7,9)]):
        if i:tap('next')
        point(x,y)
    saved=p.evaluate('model')
    assert len(saved['stops'])==4
    shot('before/trail')
    tap('brief');shot('before/photo')
    assert 'Where did Scout see the ship?' in p.locator('.signalDesk').inner_text()
    tap('open')
    assert p.locator('[data-sig=brief]').is_visible()
    print('Confirmed the earlier last-photo button repeated the question after all four taps')
    build=out/'Signal.html'
    p.reload()
    assert p.evaluate('model')==saved
    view('finish')
    assert 'You finished the map!' in p.locator('.sigTitle').inner_text()
    assert '(7, 9)' in p.locator('.sigResult').inner_text()
    assert not p.locator('[data-sig=brief],[data-sig=open],[data-sig=next]').count()
    tap('log');view('finished-list');tap('log')
    assert p.evaluate('model')==saved
    print('PASS 390 × 614 saved four-photo route reopens complete without scrolling or a replay loop')
    b.close()
