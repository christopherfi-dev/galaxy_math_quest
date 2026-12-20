"""Switch from the archived return story to the missing drone in the same browser profile."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,shutil

out=Path(sys.argv[1])
old=Path(__file__).resolve().parents[2]/'archive/2026-12-20-scout/Scout.html'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    # Small phone with browser controls taking up part of the screen.
    p=b.new_page(viewport={'width':390,'height':628},is_mobile=True,has_touch=True,offline=True,reduced_motion='reduce')
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    build=old
    p.route('**/*',lambda r:r.fulfill(path=build,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.set_default_timeout(8000)
    p.goto('http://localhost:8921/signal/')
    def shot(label):
        p.screenshot(path=out/('small-'+label+'.jpg'),quality=92)
        assert not errors,errors
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    def tap(key):p.locator(f'[data-sig="{key}"]').tap()
    tap('open')
    p.locator('[data-point="3,4"]').tap();tap('value-3')
    shot('prior')
    build=out/'Signal.html'
    p.reload()
    p.locator('.sigScene').evaluate('async e=>{await e.decode()}')
    shot('story')
    assert p.get_by_text('Scout’s last photo').is_visible()
    assert p.locator('[data-sig=open]').bounding_box()['y']+44<=628
    assert 'Scout is missing' in p.locator('.signalDesk').inner_text()
    tap('open');shot('resume')
    assert p.evaluate('model.marks[0].join()==="3,4" && model.entry[0]===3 && model.entry[1]===null')
    def fits():
        box=p.locator('[data-sig=check]').bounding_box()
        assert box['y']+box['height']<=628,box
    fits();tap('help');shot('hint');fits()
    tap('value-4');tap('check')
    assert p.evaluate('model.stops[0].join()==="3,4"')
    p.reload();shot('next');fits()
    assert p.evaluate('model.opened && model.stops.length===1')
    p.once('dialog',lambda dialog:dialog.dismiss());p.tap('#again')
    assert p.evaluate('model.stops.length===1')
    print('PASS old page to Scout at 390 x 628. Opening button visible. Mark and unfinished pair held. New plan cancelled safely.')
    b.close()
