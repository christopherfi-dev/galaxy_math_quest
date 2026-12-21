"""Offline visual check for a --fresh --painted guest. Seed the old-photo
memory and Trophy Room access, and vary the cadet in memory. The full walk
and key hunt are in check.py photos and sandwich.
"""
import argparse
from pathlib import Path
import shutil

from playwright.sync_api import sync_playwright


def visit(browser, guest, out):
    out.mkdir(parents=True, exist_ok=True)
    p = browser.new_page(viewport=dict(width=390, height=844), has_touch=True,
                         is_mobile=True, offline=True, reduced_motion='reduce')
    errors = []
    p.on('pageerror', lambda exc: errors.append(str(exc)))
    p.route('**/*', lambda r: r.fulfill(path=guest.resolve(), content_type='text/html')
            if r.request.resource_type == 'document' else r.abort())
    p.set_default_timeout(16000)
    p.goto('http://localhost:8565/station/', timeout=90000)

    def tap(label):
        p.get_by_role('button', name=label, exact=True).tap()
        assert not errors, errors

    def settle(spot):
        p.wait_for_timeout(200)
        for _ in range(160):
            if p.evaluate('!rehearsal.engine.walking && !rehearsal.engine.busy'):
                break
            p.wait_for_timeout(100)
        else:
            raise AssertionError(spot)
        assert not errors, errors

    def walk(spot):
        p.evaluate('id=>rehearsal.engine.tapSpot(id)', spot)
        settle(spot)

    def check(keys, name, sideways=False):
        prints = p.locator('#closeLook[open] #actions [data-album]')
        prints.first.wait_for()
        photos = prints.evaluate_all("""async nodes => Promise.all(nodes.map(async node=>{
          const image=node.querySelector('image');
          await image.decode();
          const {width,height}=image.getBoundingClientRect();
          const key=node.dataset.album;
          if(image.href.baseVal!==roomArt[key])throw Error(key);
          return [key,width/height];
        }))""")
        assert [key for key, _ in photos] == keys, photos
        assert all(abs(ratio - (2/3 if sideways else 3/2)) < .01 for _, ratio in photos), photos
        assert p.locator('#closeLook').evaluate("""el=>
          el.scrollWidth<=el.clientWidth+1 && el.scrollHeight<=el.clientHeight+1 &&
          [...el.querySelectorAll('button:not([hidden])')].every(b=>b.offsetHeight>=44)"""), name
        p.screenshot(path=out / (name+'.jpg'), quality=90)
        assert not errors, errors

    for label in ('Cadet 1', 'Skip', 'Later'):
        tap(label)
    def show_turn(button, phrase, name):
        choice=p.get_by_role('button',name=button,exact=True)
        choice.wait_for()
        p.wait_for_timeout(310)
        bounds=choice.bounding_box()
        assert bounds and bounds['height']>=44 and bounds['y']+bounds['height']<=p.viewport_size['height'], name
        assert phrase in p.locator('body').inner_text(),name
        p.screenshot(path=out/(name+'.jpg'),quality=90)
    walk('dock_mess')
    walk('mine')
    show_turn('Not now','by mistake','present')
    tap('Not now')
    assert not p.evaluate('rehearsal.story.mug')
    walk('mine')
    tap('Fish')
    show_turn('Back to the room','beside the other four','my-mug')
    assert p.locator('#actions image').evaluate("i=>i.href.baseVal===roomArt.Mug")
    tap('Back to the room')
    walk('mine')
    tap('Yes, please')
    show_turn('Back to the room','slides it across','refill')
    tap('Back to the room')
    walk('mine')
    tap('Drink the water')
    assert not p.evaluate('rehearsal.story.full')
    tap('Back to the room')
    walk('photo')
    check(['A7'], 'kit', sideways=True)
    tap('Rotate the photo')
    check(['A7'], 'island')
    tap('Back to the room')
    p.evaluate('rehearsal.story.seenPhoto=true')
    walk('bea')
    for label in ('The old photo', 'Can I take your picture?', 'Set the timer'):
        if label=='Set the timer':show_turn('Maybe later','both get in','timer-choice')
        tap(label)
    for cadet in range(1, 9):
        if cadet > 1:
            p.evaluate('n=>S.cadet=n', cadet)
            tap('New photo')
        check(['C3'], 'cadet-'+str(cadet))
        assert p.locator('#actions [data-album=C3]').evaluate("""(print,n)=>{
          const images=print.querySelectorAll('image');
          return images.length===2 && images[1].href.baseVal===roomArt['cadet_'+n+'_front'];
        }""", cadet)
        tap('Old photo')
        assert p.get_by_role('button',name='Take a copy',exact=True).count()==0
        assert p.locator('#actions [data-album=B3] image').count() == 1
        if cadet == 1:
            check(['B3'], 'first-crew')
            p.set_viewport_size(dict(width=1024, height=768))
    check(['B3'], 'first-crew-tablet')
    assert p.evaluate("""async ()=>{
      const copy=new Image();
      copy.src=stationIcons['kis:copy'];
      await copy.decode();
      const source=decodeURIComponent(copy.src);
      return source.includes(roomArt.B3) && !source.includes(roomArt.C3);
    }""")
    p.set_viewport_size(dict(width=844, height=390))
    tap('New photo')
    check(['C3'], 'timer-landscape')
    assert p.evaluate('rehearsal.story.newPhoto && !rehearsal.story.taken.copy')
    tap('Leave')
    walk('mess_survey')
    walk('sample')
    tap('See the shore')
    for width, height in [(844, 390), (390, 844), (320, 568)]:
        p.set_viewport_size(dict(width=width, height=height))
        check(['A7','B2'], 'two-views-'+str(width))
    tap('Back')
    tap('Leave')
    p.set_viewport_size(dict(width=390, height=844))
    walk('survey_launch')
    p.evaluate('rehearsal.story.taken.key=true;rehearsal.story.unlocked=true')
    walk('launch_club')
    tap('Go in')
    settle('club')
    walk('frame')
    check(['C4'], 'flying-pan')
    tap('Leave')
    walk('shore')
    check(['B2'], 'trip-photo')
    tap('Leave')
    assert not errors, errors
    print('PASS mug refusal and choice, timer, eight cadets, old print and copy icon, Kit’s turn, Sal’s views and both frames')
    p.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('guest', type=Path)
    parser.add_argument('out', type=Path)
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        visit(browser, args.guest, args.out)
        browser.close()
