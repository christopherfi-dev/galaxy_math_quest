"""Short portrait windows. Check the exit, map and controls using a synthetic guest."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from fixture import fixture
here=Path(__file__).resolve().parent
with sync_playwright() as w:
    b=w.chromium.launch(executable_path='/usr/bin/chromium')
    body=fixture((here/'KIS-Cadet.html').read_text())
    p=b.new_page(viewport={'width':390,'height':640},is_mobile=True,has_touch=True,offline=True)
    p.route('**/*',lambda r:r.fulfill(body=body,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8917/')
    for width,height in [(390,640),(375,620),(390,844),(360,600),(430,690),(320,568)]:
        p.set_viewport_size(dict(width=width,height=height))
        p.wait_for_timeout(550)
        p.screenshot(path=here/f'phone-{width}-{height}.jpg',quality=90)
        details=p.evaluate("""()=>{
        const box=q=>document.querySelector(q).getBoundingClientRect();
        return [innerHeight,box('#moreBtn').bottom,box('#deckMap').bottom,box('.rm-stage').top,box('.rm-stage').height,scrollY];
        }""")
        print(width,height,details)
        assert details[1]<=height and details[2]<=details[3]+8 and details[-1]==0
    b.close()
