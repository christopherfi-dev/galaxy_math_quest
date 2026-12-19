"""Pin KIS 07 as in revisit.py. Put spares on one even and one odd rack."""
from revisit import guest, setup, sync_playwright, shutil

def check(browser,mode):
    p=browser.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
    p.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8492/kis-demo/',timeout=45000)
    p.evaluate(setup)
    p.locator('#cadpick button').first.tap()
    p.tap('#skipintro')
    p.locator('#toy button').first.tap()
    p.wait_for_timeout(480)
    p.evaluate('startRacks()')
    counts=p.evaluate('widget.c')
    for parity in [0,1]:
        i=next(i for i,n in enumerate(counts) if n%2==parity)
        p.locator('[data-r="'+str(i)+'"]').tap()
    def capture(stage):
        p.wait_for_timeout(600)
        p.screenshot(path=mode+'-'+stage+'.jpg',quality=88)
        obs=p.evaluate('[widget.c,widget.add]')
        print(mode,stage,obs)
        return obs
    before=capture('before')
    assert sum(before[1])==2
    if mode=='reload':
        p.reload(timeout=45000)
        p.evaluate(setup)
        p.wait_for_timeout(520)
    else:p.tap('#leave')
    p.evaluate('startRacks()')
    after=capture('after')
    assert not any(after[1])
    p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        for mode in ['leave','reload']:check(b,mode)
        b.close()
