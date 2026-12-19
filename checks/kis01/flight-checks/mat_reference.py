"""Run with the pinned KIS 07 HTML as the only argument. Save evidence in the current folder.
This is a handler-level reproduction with the same setup as revisit.py, not a pupil walk.
"""
from pathlib import Path
from revisit import guest, setup, sync_playwright, shutil

def capture(browser, route):
    page=browser.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
    page.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    e=page.evaluate
    page.goto('http://localhost:8492/kis-demo/')
    e(setup)
    page.locator('#cadpick button').first.tap()
    page.tap('#skipintro')
    page.locator('#toy button').first.tap()
    page.wait_for_timeout(480)
    e("S.tok=35;S.calibSaw=false;save();olStart('calib')")
    def photo(which):
        page.wait_for_timeout(340)
        page.screenshot(path=Path(route+'-'+which+'.jpg'),quality=88)
    if route=='leave':photo('test')
    e("""document.querySelector('[data-sec="3"]').dispatchEvent(new MouseEvent('click',{bubbles:true}));
         $('calgo').click();fill('#ans','6');$('olput').click();widget.tapMat(0)""")
    snap="[S.tok,widget.put,$('ans').value,$('olput').ariaPressed]"
    before=e(snap)
    photo('before')
    if route=='reload':
        page.wait_for_timeout(700)
        page.reload()
        e(setup)
        page.wait_for_timeout(400)
    else:
        e("$('leave').click()")
    e("olStart('calib')")
    after=e(snap)
    photo('after')
    print(route,before,'->',after)
    assert before==[35,[1,0,0,0,0],'6','true']
    assert after==[35,[0]*5,'','false']
    page.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        for route in ('leave','reload'):capture(b,route)
        b.close()
