"""Inspect five distinct contacts on the actual panel using a stepped frame clock."""
from pathlib import Path
import shutil,sys
from playwright.sync_api import sync_playwright
from pack import build
out=Path(sys.argv[1])
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=shutil.which('chromium'))
    for width,height,reduced in [(390,844,False),(844,390,False),(320,568,False),(390,844,True)]:
        p=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,is_mobile=True,
            reduced_motion='reduce' if reduced else 'no-preference')
        p.route('**/*',lambda r:r.fulfill(body=build(),content_type='text/html'))
        p.goto('http://localhost:8937/shield/')
        p.evaluate("""()=>{
          let time=0,id=0;
          const callbacks=new Map();
          window.requestAnimationFrame=fn=>{callbacks.set(++id,fn);return id};
          window.cancelAnimationFrame=n=>callbacks.delete(n);
          window.frameUntil=target=>{
            while(time<=target){
              const queue=[...callbacks.values()];
              callbacks.clear();queue.forEach(fn=>fn(time));time+=10;
            }
          };
          play({...ShuttleRepair.fresh(),left:65,full:85,phase:'fixed',levels:Array(5).fill(17)});
        }""")
        p.locator('.sr-main').tap()
        def step(t):p.evaluate('t=>frameUntil(t)',t)
        def capture(label):
            if width in (390,844):
                p.screenshot(path=out/f"{width}-{'still-' if reduced else ''}{label}.jpg",quality=90)
        for i,index in enumerate([4,1,3,0,2]):
            when=(250+i*510) if reduced else (900+i*830)
            step(when-250 if reduced else when-210)
            if not reduced and i==0:capture('approach')
            assert 'safe' not in p.locator('.sr-context').inner_text()
            assert p.locator('.sr-main').is_disabled()
            step(when+50)
            assert p.locator('.sr-feedback').inner_text()==f'{i+1} of 5 rocks stopped.'
            if not reduced:
                assert p.locator('.sr-plate').nth(index).get_attribute('stroke')=='#ffe886'
                assert p.locator('.sr-flight').nth(i).get_attribute('opacity')=='1'
                capture(f'hit-{i+1}')
            else:
                assert p.locator('.sr-flight[opacity="0"]').count()==5
                assert p.locator('.sr-orbit').get_attribute('transform') is None
            step(when+360)
            assert p.locator('.sr-pass[opacity="1"]').count()==i+1
            if i==1:capture('rebound')
        step(5400)
        assert p.locator('.sr-pass').count()==5 and p.locator('.sr-main').is_enabled()
        assert 'The Firefly is safe' in p.locator('.sr-context').inner_text()
        assert p.locator('.sr-level').all_text_contents()==['17']*5
        capture('held')
        p.reload()
        assert p.locator('.sr-pass').count()==5 and p.locator('.sr-flight').count()==0
        print('PASS five sections, result after last impact, reload',width,height,'reduced motion',reduced)
        p.close()
    browser.close()
