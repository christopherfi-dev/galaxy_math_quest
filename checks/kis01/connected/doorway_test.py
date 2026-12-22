"""Play an offline, painted KIS build through real touch events. No live saves."""
import argparse
from pathlib import Path
import shutil
from time import monotonic
from playwright.sync_api import sync_playwright


def journey(p, args, width):
    errors = []
    p.on('pageerror', lambda error: errors.append(str(error)))
    p.route('**/*', lambda route: route.fulfill(path=args.html.resolve())
            if route.request.resource_type == 'document' else route.abort())
    p.goto('http://localhost:8964/doorway/', timeout=90000)
    evaluate = p.evaluate

    def wait(condition):
        end = monotonic()+14
        while not evaluate(condition):
            assert not errors, errors
            assert monotonic() < end, (condition, evaluate('[TS().room, TS().x, TS().y]'))
            p.wait_for_timeout(30)

    def photo(name):
        if args.out:
            args.out.mkdir(parents=True, exist_ok=True)
            p.screenshot(path=args.out/f'{width}-{name}.png')

    def touch(x, y):
        point = evaluate("""([x,y])=>{
          const r=document.querySelector('.rm-stage').getBoundingClientRect();
          return [r.x+x*r.width/2000,r.y+y*r.height/1125].map(Math.round);
        }""", [x, y])
        assert 0 < point[0] < width, point
        p.touchscreen.tap(*point)

    for label in ['Cadet 1', 'Skip', 'Later']:
        p.get_by_role('button', name=label, exact=True).tap()
        p.wait_for_timeout(350)
    while evaluate('READ.open'):
        p.tap('#cardok')
        p.wait_for_timeout(300)
    progress = '[S.cadet,S.ship,S.cards,S.parts,S.done,rehearsal.story.pocket]'
    before = evaluate(progress)
    evaluate("""()=>{
      window.samples=[];
      function frame(){
        const a=rehearsal.engine,s=TS();
        if(a.busy || a.walking){
          const sprites=[...document.querySelectorAll('.deck-walker')].filter(d=>d.offsetHeight);
          const d=sprites[0], r=d.getBoundingClientRect();
          const stage=document.querySelector('.rm-stage');
          const b=stage.getBoundingClientRect(), v=document.querySelector('#tallyview').getBoundingClientRect();
          const visible=sprites.length===1 && r.left>=v.left && r.right<=v.right &&
            r.bottom>=v.top && r.top<=v.bottom && getComputedStyle(d).visibility==='visible';
          samples.push({room:s.room,visible,legal:a.walkable(a.ROOMS[s.room],s.x,s.y),
            x:Math.round(2000*((r.left+r.right)/2-b.left)/b.width),step:d._wfOn,
            across:d.parentElement===stage,face:s.face});
        }
        requestAnimationFrame(frame);
      }
      frame();
    }""")

    def go(room, x, y, *, detail=False):
        evaluate('samples.length=0')
        touch(x, y)
        wait('rehearsal.engine.busy')
        if detail:
            touch(1000, 830)  # a second touch must not replace the crossing
            wait('samples.some(s=>s.across && s.x>1670)')
            assert evaluate("""['ks_shield','ks_dock'].every((room,i)=>{
                 const door=rehearsal.engine.roomEls[room]._doors[i?'west':'east'];
                 return door.style.visibility==='visible' &&
                   door._leaves.every(leaf=>leaf.style.transform.includes('translateX'));
            })""")
            photo('enter')
            wait('samples.some(s=>s.across && s.x<360)')
            photo('emerge')
        wait('!rehearsal.engine.busy && !rehearsal.engine.walking')
        assert not errors, errors
        assert evaluate('[TS().room,rehearsal.story.room]') == ['ks_'+room,room]
        assert evaluate('samples.every(s=>s.visible && s.legal)'), evaluate('samples.filter(s=>!s.visible || !s.legal).slice(0,4)')
        assert evaluate('rehearsal.world.deck().length===9')
        if detail:
            assert evaluate("""new Set(samples.filter(s=>s.across).map(s=>s.step)).size===4 &&
                samples.filter(s=>s.across).every(s=>s.face==='right') &&
                TS().x===625 && TS().y===650""")
            photo('walk-in')
        print(width, room, x, y, 'visible frames', evaluate('samples.length'), flush=True)

    def stage_y():
        return evaluate('document.querySelector(".rm-stage").getBoundingClientRect().top + scrollY')
    original_y = stage_y()
    go('shield', 225, 475)
    assert abs(stage_y()-original_y) <= 1, (original_y,stage_y())
    photo('shield')
    go('dock', 1642, 635, detail=True)  # yellow floor arrow
    assert abs(stage_y()-original_y) <= 1, (original_y,stage_y())
    go('shield', 358, 645)
    if width==390:
        p.tap('.deck-zoom')
        wait('document.querySelector(".deck-zoom").getAttribute("aria-pressed")==="true"')
    go('dock', 1582, 642)  # fingertip just inside the arrow
    go('shield', 209, 444)
    go('engine', 1000, 278)
    go('shield', 1000, 972)
    go('dock', 1780, 440)
    p.reload(timeout=90000)
    wait("TS().room==='ks_dock' && !kisArrival.open")
    assert evaluate(progress) == before and not errors, errors
    p.tap('#deckMap')
    wait('deckDialog.open')
    assert evaluate("deckDialog.querySelector('.dm-where').textContent.includes('Arrival Dock')")
    print('PASS', width, 'door, arrow, tolerance, rear and return, map, reload', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('html', type=Path)
    parser.add_argument('--out', type=Path)
    parser.add_argument('--width', type=int, choices=[390,768,1024], default=390)
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        journey(browser.new_page(viewport={'width':args.width,'height':{390:844,768:1024,1024:768}[args.width]},
                                 has_touch=True, is_mobile=True), args, args.width)
        browser.close()
