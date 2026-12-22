"""Read a repeated reply and scroll a long caption in an isolated phone guest."""
from fixture import here
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
    b=w.chromium.launch(executable_path='/usr/bin/chromium')
    p=b.new_page(viewport=dict(width=390,height=625),has_touch=True,is_mobile=True,offline=True)
    html=(here/'KIS-Cadet.html').read_text().replace('const rehearsal=(function(giveCard,storeShip){','S.kisOpening="done";S.cadet=1;S.ship="Skylark";const rehearsal=(function(giveCard,storeShip){')
    p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html'))
    p.goto('http://localhost:8911/')
    p.wait_for_timeout(600)
    p.evaluate("""()=>{lines=[{text:'The test light comes on when every socket has a plug that fits. I count one shape at a time. Find the panel with shapes on the left. Fit the plugs to turn on the test light.'}];drawLog()}""")
    p.wait_for_timeout(400)
    p.screenshot(path=here/'more.jpg',quality=92)
    for i in range(12):
        visible,gap,bottom=p.evaluate("""()=>{
            const a=document.querySelector('#log .new'),btn=document.querySelector('#logmore')
            return [!btn.hidden,btn.getBoundingClientRect().left-a.getBoundingClientRect().right,
            a.getBoundingClientRect().bottom-a.closest('.log').getBoundingClientRect().bottom]
        }""")
        print('visible, space beside words, end below box',visible,gap,bottom)
        if not visible:
            assert bottom<=1 and i>0
            break
        assert gap>=0
        p.locator('#logmore').tap()
        p.wait_for_timeout(600)
    else:raise AssertionError('could not finish reading')
    p.screenshot(path=here/'end.jpg',quality=92)
    b.close()
