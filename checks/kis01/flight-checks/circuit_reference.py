"""Run with the pinned KIS 07 HTML path as the only argument, from an evidence directory.
Use the original handlers with the reading delay skipped, as in revisit.py.
"""
from pathlib import Path
from revisit import guest, setup, sync_playwright, shutil

def capture(browser, route):
    page=browser.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
    page.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    page.goto('http://localhost:8492/kis-demo/',timeout=45000)
    e=page.evaluate
    e(setup)
    page.locator('#cadpick button').first.tap()
    page.tap('#skipintro')
    page.locator('#toy button').first.tap()
    page.wait_for_timeout(480)
    e("""startBoard();
    widget.wires.forEach((w,j)=>{if(w.ok)click('[data-w="'+j+'"]')});
    $('try').click();click('[data-w]')""")
    def record(label):
        page.wait_for_timeout(500)
        page.screenshot(path=Path(route+'-'+label+'.jpg'),quality=88)
        obs=e("""[widget.round+1,widget.n,widget.wires.map(w=>w.label),
               widget.wires.flatMap((w,i)=>w.on?[i]:[]),$('wirecount').textContent]""")
        print(route,label,obs)
        return obs
    before=record('before')
    if route=='reload':
        page.wait_for_timeout(700)
        page.reload(timeout=45000)
        e(setup)
        page.wait_for_timeout(400)
    else:
        e("$('leave').click()")
    e("startBoard()")
    after=record('after')
    assert before[0]==2 and before[3]==[0] and after[0]==1 and not after[3]
    page.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        for route in ('leave','reload'):capture(b,route)
        b.close()
