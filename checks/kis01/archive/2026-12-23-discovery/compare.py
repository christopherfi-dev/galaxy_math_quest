"""Offline checks of what the existing screens reveal. Never writes to the games."""
import subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
rev = 'bb59f3574b673799dc207798e59fab906b22fd36'
def page_for(browser, name):
    doc = subprocess.check_output(['git', 'show', rev + ':docs/' + name + '/index.html'], cwd=root)
    p = browser.new_page(viewport={'width':1024,'height':768}, has_touch=True, offline=True)
    url = 'https://station.test/' + name + '/'
    p.route('**/*',lambda r: r.fulfill(body=doc, content_type='text/html') if r.request.url==url else r.abort())
    p.set_default_timeout(15000)
    p.goto(url, timeout=90000)
    p.wait_for_timeout(800)
    return p

def walk_kis(browser):
    p = page_for(browser, 'kis-dev')
    def button(name):
        p.get_by_role('button', name=name, exact=True).tap()
        p.wait_for_timeout(450)
    def read():
        for _ in range(5):
            if not p.evaluate('READ.open'):
                return
            p.locator('#cardok').tap()
            p.wait_for_timeout(350)
    def wait():
        p.wait_for_timeout(380)
        for _ in range(200):
            if p.evaluate("!rehearsal.engine.walking && !rehearsal.engine.busy"): break
            p.wait_for_timeout(90)
        else: raise TimeoutError("Walk stalled")
        p.wait_for_timeout(420)
    def touch(key):
        read()
        pt = p.evaluate("""id=>{
            const [x,y,u,v]=rehearsal.world.here(id).box;
            const b=document.querySelector('.rm-stage').getBoundingClientRect();
            return [b.left+(x+u)/4000*b.width,b.top+(y+v)/2250*b.height];
        }""",key)
        p.touchscreen.tap(*pt)
        wait()
    def record(label):
        print(label, ' '.join(p.locator('body').inner_text().split())[-450:])
        p.screenshot(path=root/(label+'.jpg'))
    for label in ['Cadet 1','Skip','Later']:
        button(label)
    read()
    touch('dock_shield')
    read()
    p.locator('#acts').tap()
    p.locator('[data-v="look behind"]:visible').first.tap()
    p.locator('[data-w="poster"]:visible').first.tap()
    wait()
    record('actions')
    read()
    touch('poster')
    record('tap')
    button('Look behind it')
    record('behind')
    button('Leave')
    touch('shield_dock')
    touch('note')
    record('note')
    button('Back to the room')
    touch('dock_mess')
    touch('mess_survey')
    touch('survey_grille')
    record('grille')
    print('Visit before opening ladder',p.evaluate('[rehearsal.story.room,!!rehearsal.story.passage]'))
    p.close()

if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
        walk_kis(browser)
        browser.close()
