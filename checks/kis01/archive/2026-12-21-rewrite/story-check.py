"""Exercise story branches on an offline painted guest with synthetic state.
Expose local handlers only in the test copy. No walking or pupil claims.
"""
from pathlib import Path
import shutil
import sys
from playwright.sync_api import sync_playwright

html = Path(sys.argv[1]).read_text()
hook = "const rehearsal=startWorld(plan,connection);"
assert html.count(hook) == 1
html = html.replace(hook, hook + """
window.storyProbe={s,touch,use,steps,meetJo,joPhoto,cast,inspectShip,inspectPad,
  moonLocker,readDockPaper,art,things,heldRows,askSal,fieldReport,closeLook,present,
  shipDecals,drawer:()=>panel(),line:()=>$('msg').textContent};
""")
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    page = browser.new_page(viewport={'width':390,'height':844},has_touch=True,
                            is_mobile=True,reduced_motion='reduce')
    errors = []
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.route('**/*',lambda r:r.fulfill(body=html, content_type='text/html')
               if r.request.resource_type=='document' else r.abort())
    page.goto('http://localhost:8249/story/',timeout=90000)
    for label in ['Cadet 1','Skip','Later']:
        page.get_by_role('button',name=label,exact=True).tap(timeout=15000)
    page.wait_for_timeout(400)
    report = page.evaluate("""()=>{
      const p=window.storyProbe,s=p.s,passed=[];
      const assert=(ok,name)=>{if(!ok)throw Error(name+' / '+p.line()); passed.push(name)};
      const original=JSON.stringify([S.cards,S.done,S.parts,S.launched]);
      const has=t=>p.line().includes(t);
      const names=()=>[...p.drawer().querySelectorAll('button')].map(b=>b.textContent);
      const press=label=>[...p.drawer().querySelectorAll('button')].find(b=>b.textContent===label).onclick();
      const longest=SHIPNAMES.first.flatMap(a=>SHIPNAMES.second.filter(b=>shipPairOk(a,b)).map(b=>a+' '+b))
        .sort((a,b)=>b.length-a.length)[0];
      S.ship=longest; rehearsal.repaint();p.inspectShip();
      assert(has(longest)&&p.shipDecals().includes(longest),'longest name in ship text and hull ('+longest+')');
      p.meetJo();press('How can I fly my ship?');
      assert(has('five parts')&&has('three tasks')&&has('Engine Core')&&has('Shield Generator'),'Jo explains today’s two parts');
      press('Leave');
      p.readDockPaper();assert(has('cadet')&&p.drawer().querySelector('.dock-paper'),'note kept');
      p.moonLocker();assert(p.drawer().querySelector('input').ariaLabel.includes('one or two digits'),'named locker input');
      press('Open');assert(has('one or two digits'),'missing input');
      p.moonLocker();p.drawer().querySelector('input').value='0';press('Open');
      assert(has('yellow moon')&&!s.open,'wrong code');
      s.moved=false;s.light=false;p.touch('poster');press('Look behind it');press('Press');
      assert(has('Arrival Dock')&&!has('steps')&&!has('tunnel'),'switch first hides steps');
      s.light=false;s.moved=true;p.touch('poster');press('Look behind it');press('Press');
      assert(has('steps')&&has('Arrival Dock'),'switch after crate');
      s.room='survey';s.unwrapped=true;s.taken.string=true;s.pocket.push('string');
      p.touch('parcel');assert(!has('half'),'knot only');
      s.shared=true;p.touch('parcel');assert(has('half'),'shared lunch');
      s.snackSeat=true;s.shared=false;p.touch('kit');assert(has('seat'),'drawing remembered');
      s.report='Can we test another spot?';p.askSal();
      assert(has('next visit')&&!has('green')&&p.cast.nav.question.includes('far shore'),'Sal remembers the plan');
      press('Is the water safe?');assert(has('don’t know')&&has('one spot'),'water uncertainty');
      s.room='shield';s.taken.key=true;s.raised=true;p.use('string','well');
      assert(has('picked up')&&!has('slips'),'no lost key');
      s.tied=true;assert(p.things.magnet.includes('tied'),'tied magnet');
      s.tied=false;assert(p.things.magnet.includes('loop')&&!p.things.magnet.includes('tied'),'untied magnet');
      p.joPhoto();press('Who took the picture?');assert(has('camera'),'before timer');
      s.newPhoto=true;p.joPhoto();press('Who took the picture?');assert(has('new photo'),'after timer');
      s.seenPhoto=true;p.touch('bea');assert(names().includes('Our new photo'),'Bea names new picture');
      assert((p.art('console',s).match(/★/g)||[]).length===1&&!p.art('cart',s).includes('×'),'desk star and plain crates');
      assert(original===JSON.stringify([S.cards,S.done,S.parts,S.launched]),'unchanged rewards');
      return passed;
    }""")
    assert not errors,errors
    print(*['PASS '+case for case in report],sep='\n')
    browser.close()
