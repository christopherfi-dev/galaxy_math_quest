"""Scripted guest conversations. Uses known room spots and one seeded photo memory."""
from pathlib import Path
import shutil
import sys

from playwright.sync_api import sync_playwright


def visit(browser, question=None):
    page = browser.new_page(viewport=dict(width=1024, height=768), has_touch=True,
                            offline=True, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.route('**/*', lambda r: r.fulfill(path=Path(sys.argv[1]).resolve(), content_type='text/html')
               if r.request.resource_type == 'document' else r.abort())
    page.set_default_timeout(12000)
    page.goto('http://localhost:8565/station/', timeout=90000)
    evaluate = page.evaluate

    def photo(label):
        if len(sys.argv)<3:return
        out=Path(sys.argv[2])
        out.mkdir(exist_ok=True,parents=True)
        page.screenshot(path=out/(label+'.jpg'),quality=86)
    def tap(label):
        page.get_by_role('button', name=label, exact=True).tap()
        page.wait_for_timeout(160)
        assert not errors, errors

    def walk(spot):
        if spot == 'worker':
            page.touchscreen.tap(*evaluate("""()=>{
              const m=rehearsal.engine.matesAt().find(m=>m.id==='worker');
              const b=document.querySelector('.rm-stage').getBoundingClientRect();
              return [b.x+m.x*b.width/2000,b.y+(m.y-m.h/2)*b.height/1125];
            }"""))
        else:
            evaluate('id=>rehearsal.engine.tapSpot(id)', spot)
        page.wait_for_timeout(200)
        for _ in range(150):
            if evaluate('!rehearsal.engine.walking && !rehearsal.engine.busy'):
                break
            page.wait_for_timeout(80)
        else:
            raise AssertionError(spot)
        assert not errors, errors

    def line(text):
        page.locator('#cardtext').filter(has_text=text).wait_for()

    def reload():
        page.reload(timeout=90000)
        page.wait_for_timeout(450)
        assert not errors, errors

    tap('Cadet 1')
    if question:
        tap('Next')
        tap('Next')
        tap('The ' + question)
    tap('Skip')
    tap('Later')
    progress = evaluate('[S.cards,S.parts,S.done,S.launched]')
    walk('dock_mess')
    if not question:
        walk('worker')
        line('other boot')
        assert not page.get_by_text('They found a boot', exact=False).count()
        tap('Leave')
        walk('photo')
        tap('Rotate the photo')
        tap('Back to the room')
    walk('mess_survey')
    reload()
    if question:
        tap('Call Control')
        line('Sal left a jar here')
        photo('control-'+question)
        tap('Goodbye')
        page.tap('#cardok')
    walk('sample')
    line('You asked about the ' + question if question else 'two photos')
    photo('sample-'+(question or 'skip'))
    tap('See the shore')
    tap('Back')
    tap('Tilt the jar')
    tap('Back')
    if question:
        assert evaluate('rehearsal.story.kisQuestion') == question
        page.close()
        print('PASS opening and Survey after reload', question)
        return
    tap('Leave a note')
    tap('I see green dots.')
    line('Could they be alive?')
    photo('note')
    tap('Back')
    tap('Change my note')
    tap('Are there trees?')
    line('dry my socks')
    reload()
    walk('sample')
    line('Are there trees?')
    tap('Ask Sal')
    line('dry my socks')
    tap('Back')
    tap('Change my note')
    tap('Can we test another spot?')
    line('far shore')
    tap('Is the water safe?')
    line('one spot')
    tap('Leave')
    walk('kit')
    tap('Why did you write “Trees”?')
    line('forest')
    tap('Leave')
    walk('kit')
    tap('Can I see your drawing?')
    tap('A seat for your lunch!')
    tap('Leave')
    reload()
    walk('kit')
    tap('Can I see your drawing?')
    assert 'Your idea!' in page.locator('#msg').inner_text()
    photo('sketch')
    tap('Leave')
    print('PASS three replies, revised note, one sample, Kit remembers a drawing')
    walk('survey_launch')
    walk('radio')
    line('red lace')
    page.tap('#cardok')
    walk('launch_survey')
    walk('survey_mess')
    walk('worker')
    tap('Leave')
    reload()
    assert evaluate('rehearsal.story.boot') == 'heard'
    walk('worker')
    tap('They found a boot at the dock!')
    reload()
    assert evaluate('rehearsal.story.boot') == 'told'
    walk('mess_dock')
    walk('dock_mess')
    reload()
    walk('worker')
    line('Two boots!')
    tap('Where was it?')
    line('toast')
    photo('boot')
    page.tap('#cardok')
    print('PASS no early news, Lou waits through refusal and reload, later return')
    walk('mess_engine')
    walk('worker')
    assert not page.get_by_text('The old photo', exact=True).count()
    tap('Leave')
    evaluate('rehearsal.story.seenPhoto=true')
    walk('worker')
    tap('The old photo')
    line('helmet')
    photo('pip')
    page.tap('#cardok')
    walk('engine_shield')
    reload()
    walk('shield_weapons')
    walk('worker')
    tap('The old photo')
    line('Pip and I')
    photo('nia')
    assert evaluate('[S.cards,S.parts,S.done,S.launched]') == progress
    assert not errors, errors
    page.close()
    print('PASS Pip and Nia after seeded photo memory, unchanged rewards')


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for topic in ([sys.argv[3]] if len(sys.argv)>3 else ('water', 'hill', None)):
        visit(browser, topic)
    browser.close()
