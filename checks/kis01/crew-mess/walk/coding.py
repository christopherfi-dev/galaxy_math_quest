"""Check the playable KIS 07 number grid separately from the paper lock."""
import sys,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

here=Path(__file__).resolve().parent
sys.path.insert(0,str(here.parents[1]/'flight-checks'))
from revisit import guest, setup  # pinned, hash checked. Supply the guest as argv[1].
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for width,height in [(1024,768),(768,1024)]:
        p=b.new_page(viewport=dict(width=width,height=height),has_touch=True)
        p.set_default_timeout(4000)
        errors=[]
        p.on('pageerror',lambda ex:errors.append(str(ex)))
        p.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
        p.goto('http://localhost:8492/kis-demo/')
        e=p.evaluate
        e(setup)
        p.locator('#cadpick button').first.tap()
        p.tap('#skipintro')
        p.locator('#toy button').first.tap()
        p.wait_for_timeout(500)
        # Direct entry isolates the grid from finding the correct object.
        e('startDrones()')
        values=e('S.wcode.nums')
        assert len(values)==36
        odd=[i for i,v in enumerate(values) if v%2]
        assert len(odd)==16
        def switch(i):
            p.tap(f'#pic [data-c="{i}"]')
        switch(odd[0]);p.tap('#try')
        assert e('S.wcode.lit.length===1&&!S.done.drones')
        assert '15 odd' in p.inner_text('#msg')
        p.tap('#leave');e('startDrones()')
        assert e('S.wcode.nums')==values and e('S.wcode.lit')==odd[:1]
        for i in odd[1:]:switch(i)
        p.tap('#try')
        assert 'clicks open' in p.inner_text('#msg')
        p.screenshot(path=f'/tmp/kis-grid-{width}.jpg',quality=85)
        p.wait_for_timeout(1800)
        assert e('!!S.done.drones') and not errors,errors
        print(width,'partial, feedback, leave, exact resume, all 16 odds, completion OK')
        p.close()
    b.close()
