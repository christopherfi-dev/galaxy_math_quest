"""Exercise a saved call, a fast second tap and compact views without touching a real guest."""
import shutil
from playwright.sync_api import sync_playwright
from pack import build

with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=shutil.which('chromium'))
    p=browser.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
    p.route('**/*',lambda r:r.fulfill(body=build(),content_type='text/html'))
    p.goto('http://localhost:8937/shield/')
    p.evaluate("play({...ShuttleRepair.fresh(),levels:[12,12,12,12,12],phase:'report'})")
    for step in ['report','radio']:
        p.reload()
        assert p.locator('.sr').get_attribute('data-step')==step
        btn=p.locator('.sr-main')
        assert btn.is_disabled()
        box=btn.bounding_box()
        for _ in range(2):
            p.touchscreen.tap(box['x']+box['width']/2,box['y']+box['height']/2)
        assert p.locator('.sr').get_attribute('data-step')==step
        btn.tap()
    assert p.locator('.sr').get_attribute('data-step')=='order'
    print('PASS both messages survive reload and fast taps')
    failures=[]
    for width,height in [(320,568),(375,667),(390,720),(390,844),(844,390),(768,1024),(1024,768)]:
        p.set_viewport_size(dict(width=width,height=height))
        for phase in ['find','balance','report','radio','order','share']:
            p.evaluate("""phase=>{
              const m=ShuttleRepair.fresh();
              if(!['find','balance'].includes(phase))m.levels.fill(12);
              if(phase==='share')m.reserve=35;
              play({...m,phase});
            }""",phase)
            excess=p.locator('#closeLook').evaluate('el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight]')
            if max(excess)>1:failures.append((width,height,phase,excess))
    print('Overflow',failures)
    assert not failures
    browser.close()
