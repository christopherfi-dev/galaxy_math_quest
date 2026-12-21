"""Inspect a fresh Arrival Dock by tapping the note first. No seeded progress or solution."""
from pathlib import Path
import hashlib,shutil
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
guest=here.parent/'2026-12-21-first-paint/KIS-Cadet.html'
print('Local Pages copy',hashlib.sha256(guest.read_bytes()).hexdigest())
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=b.new_page(viewport=dict(width=852,height=326),is_mobile=True,has_touch=True,offline=True)
    p.set_default_timeout(45000)
    p.route('**/*',lambda r:r.fulfill(path=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8367/kis-dev/',timeout=90000)
    def press(label):
        p.get_by_role('button',name=label,exact=True).tap()
        p.wait_for_timeout(320)
    def dismiss():
        for _ in range(6):
            if not p.evaluate('READ.open'):return
            p.tap('#cardok')
            p.wait_for_timeout(400)
    def shot(name):
        p.screenshot(path=here/(name+'.jpg'),quality=92)
        print(name,p.locator('body').inner_text()[-245:].replace('\n',' '))
    def look(spot):
        dismiss()
        pt=p.evaluate('''name=>{
           const [l,t,r,b]=rehearsal.world.here(name).box;
           const a=document.querySelector('.rm-stage').getBoundingClientRect();
           return [a.left+a.width*(l+r)/4000,a.top+a.height*(t+b)/2250]
        }''',spot)
        p.touchscreen.tap(*pt)
        p.wait_for_timeout(260)
        for _ in range(200):
            if p.evaluate('!rehearsal.engine.busy&&!rehearsal.engine.walking'):break
            p.wait_for_timeout(80)
        p.wait_for_timeout(520)
        shot(spot)
    press('Cadet 1')
    press('Skip')
    press('Later')
    dismiss()
    shot('dock')
    look('note')
    assert 'Count the boxes in the stack.' in p.locator('#cardtext').inner_text()
    look('stack')
    press('Describe the rows')
    shot('rows')
    press('Leave')
    look('locker')
    assert 'secret code' in p.locator('#closeLook').inner_text()
    b.close()
