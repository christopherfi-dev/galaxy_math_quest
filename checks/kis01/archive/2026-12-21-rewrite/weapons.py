"""Exercise both orders using the packed wall and source panels in isolation.
Uses test doubles for room drawing, persistence and the shared dialogue.
Run with Python Playwright, Chromium and a path to the current packed guest.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, shutil, sys

base=Path(__file__).resolve().parents[2]
wall=json.JSONDecoder().raw_decode(Path(sys.argv[1]).read_text().split('const targetTemplate=',1)[1])[0]
source="""
const s={}, $=id=>document.getElementById(id), leave=['Leave',()=>{}],panel=()=>$('actions');
const save=()=>{},present=fn=>fn(),drawFurniture=()=>{},drawLog=()=>{},host={engine:{roomEls:{}}};
let lines=[];
function say(msg,options=[]){
 $('msg').textContent=msg; panel().replaceChildren();
 for(const [label,act] of options){
   const b=document.createElement('button');b.textContent=label;b.onclick=act;panel().append(b);
 }
}
"""+'const targetTemplate='+json.dumps(wall)+';\n'
for name in ['discoveries/art.js','weapons/targets/rules.js','weapons/targets/wall.js',
             'connected/racks-model.js','connected/racks.js','connected/target.js']:
    source+=(base/name).read_text()+'\n'

def run(browser,width,height,racks_first):
    p=browser.new_page(viewport={'width':width,'height':height},offline=True)
    p.set_default_timeout(16000)
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    p.set_content('<style>'+(base/'connected/close.css').read_text()+'</style>'
        '<dialog id="closeLook" open><div id="msg"></div><div id="actions"></div>'
        '<button class="return">Back to the room</button></dialog>')
    p.add_script_tag(content=source)
    def fits(phase):
        assert not errors,errors
        size=p.locator('#closeLook').evaluate('el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight]')
        assert max(size)<=1,(width,phase,size)
    def tap(label):
        p.get_by_role('button',name=label,exact=True).evaluate('el=>el.click()')
    def racks():
        p.evaluate('inspectRacks()')
        tap('Try it')
        for el in p.locator('.supplyRack').all():
            if el.locator('svg g').count()%2: el.evaluate('el=>el.click()')
        tap('Lock the racks')
        assert ('already powered' if not racks_first else 'can power') in p.locator('.rackKeys').inner_text()
        fits('locked')
    def wall():
        p.evaluate('inspectTarget()')
        tap('Try it')
        fits('intro')
        p.locator('#wallHost summary').evaluate('el=>el.click()')
        fits('choices')
        tap('Nine targets')
        assert p.locator('#stop').is_hidden()
        for n in [9,8,7,8]:tap('Hit '+str(n))
        tap('Stop & add')
        for guess in ['','ab','31','32','14']:
            p.locator('#answer').fill(guess);tap('Check')
            if guess!='32':assert p.locator('#feedback').inner_text()
            fits('answer '+guess)
        if racks_first:tap('Show me the share')
        else:
            p.locator('#answer').fill('16');tap('Check')
        assert p.evaluate('s.cannonTrial')=={'power':16,'shown':racks_first}
        assert 'model ship' in p.locator('#why').inner_text()
        fits('powered')
        tap('Start over')
    def model(powered):
        p.evaluate('inspectModel()')
        assert p.get_by_role('button',name='Fire both').is_visible()==powered
        tap('Fire both' if powered else 'Fire one')
        assert ('straight' if powered else 'turns') in p.locator('#msg').inner_text()
    model(False)
    if racks_first:
        racks();model(False);wall()
    else:
        wall();model(True);racks()
    model(True)
    p.evaluate('inspectRacks()');tap('Look back')
    assert 'already powered' in p.locator('.rackKeys').inner_text()
    fits('reopen')
    print('PASS',width,'racks first, revealed share' if racks_first else 'wall first, supplied share')
    p.close()

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for size in [(390,844),(1024,768),(768,1024)]:
        for first in [True,False]:run(browser,*size,first)
    browser.close()
