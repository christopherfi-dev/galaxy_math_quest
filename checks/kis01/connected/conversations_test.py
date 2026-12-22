"""Offline guest, synthetic checkpoints and real touch choices. No discovery claims."""
import argparse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
from threading import Thread

from playwright.sync_api import sync_playwright


def check(page, args):
    errors = []
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.set_default_timeout(15000)
    evaluate = page.evaluate

    def tap(label):
        page.get_by_role('button', name=label, exact=True).tap()
        page.wait_for_timeout(200)
        assert not errors, errors

    def touch(spot):
        # Use the same centre taps as connected/check.py.
        x, y = evaluate("""id=>{
          const [l,t,r,b]=rehearsal.world.here(id).box;
          const a=document.querySelector('.rm-stage').getBoundingClientRect();
          return [a.left+(l+r)*a.width/4000,a.top+(t+b)*a.height/2250];
        }""", spot)
        page.touchscreen.tap(x, y)
        page.wait_for_timeout(250)
        for _ in range(200):
            if evaluate('!rehearsal.engine.busy && !rehearsal.engine.walking'):
                break
            page.wait_for_timeout(60)
        else:
            raise AssertionError('walk stalled')
        page.wait_for_timeout(200)
        assert not errors, errors

        if spot=='jo' and page.get_by_role('button',name='Other questions',exact=True).is_visible():
            tap('Other questions')

    def photo(name):
        if args.out:
            page.screenshot(path=args.out / (name + '.jpg'), quality=88)

    def menu(name):
        selector = '#closeLook[open] #actions button' if page.locator('#closeLook[open]').count() else '#cardrow [data-tb]'
        page.locator(selector+':enabled').first.wait_for()
        labels = page.locator(selector).all_text_contents()
        print(name, labels)
        assert ('Leave' in labels or 'Maybe later' in labels) and len(labels) <= 5
        assert page.locator(selector).evaluate_all("""buttons=>buttons.every(b=>{
          const r=b.getBoundingClientRect();
          return r.left>=0 && r.right<=innerWidth && r.top>=0 && r.bottom<=innerHeight;
        })""")
        photo(name)
        return labels

    def reload():
        page.reload(timeout=90000)
        page.wait_for_timeout(500)
        assert not errors, errors
        assert evaluate("READ.on && !kisArrival.open && rehearsal.story.room==='dock'")

    def use_card():
        page.tap('#packBtn')
        page.tap('[data-inv="kis:keepsake"]')
        page.tap('[data-iv=use]')
        if page.locator('#aim').is_hidden():  # earlier guests ask twice
            tap('Use')
        touch('jo')

    def owner(who):
        assert evaluate("""who=>{
          const s=rehearsal.story;
          return Boolean(s.gift)===(who==='gift') &&
            s.pocket.filter(k=>k==='keepsake').length===(who==='jo'?0:1) &&
            s.handed.filter(x=>x.thing==='keepsake'&&x.at==='jo').length===(who==='jo'?1:0);
        }""", who), who
        assert evaluate('[S.cards,S.parts,S.launched]') == progress

    def seed(patch):
        evaluate("""patch=>{
          const key=Object.keys(localStorage).find(k=>/^kis-(connected|arrival|cadet)-story-01$/.test(k));
          localStorage.setItem(key,JSON.stringify({...rehearsal.story,...patch}));
        }""", patch)
        reload()

    # Generate valid completed radio saves with the live model's operations.
    # Skip the other jobs and item hunt. Every change of ownership uses the UI.
    swap = Path(__file__).resolve().parents[1] / 'power' / 'swap'
    models = '\n'.join((swap / name).read_text() for name in ('model.js', 'crew.js'))
    radio = evaluate('()=>{\n' + models + """
      const powerSwap=GMQSwap.example(), radioCrew=GMQRadio.make();
      function send(model,state,n){
        for(const digit of String(n))model.act(state,digit);
        model.act(state,'send');
      }
      for(let i=0;i<3;i++){
        send(GMQSwap,powerSwap,GMQSwap.current(powerSwap).answer);
        if(i!==2)GMQSwap.act(powerSwap,'next');
      }
      GMQRadio.act(radioCrew,'mission');
      for(let i=0;i<5;i++){
        GMQRadio.act(radioCrew,'bot'+i);
        const answer=GMQRadio.task(radioCrew).answer;
        send(GMQRadio,radioCrew,answer);
        const split=radioCrew.bots[i].split;
        if(split)send(GMQRadio,radioCrew,answer-split.light);
        GMQRadio.act(radioCrew,'crew');
      }
      return {powerSwap,radioCrew};
    }""")

    for label in ('Cadet 1', 'Skip', 'Later'):
        tap(label)
    if not args.baseline:
        assert page.locator('.rm-mate:visible').inner_text() == 'Cadet Sam'
        photo('dock')
    progress = evaluate('[S.cards,S.parts,S.launched]')
    original = evaluate('rehearsal.story')

    def answered(mode):
        return dict(powerSwap=radio['powerSwap'],radioCrew=dict(radio['radioCrew'],reply=mode))

    def check_radio(who, mode, name):
        owner(who)
        assert evaluate('rehearsal.story.radioCrew.reply') == mode
        touch('jo')
        labels = menu(name)
        assert ('The old photo' in labels) == evaluate('!!rehearsal.story.seenPhoto')
        assert ('Tell me about it' in labels) == (who == 'jo')
        assert ('What should I look for?' in labels) == (who == 'gift')
        if args.baseline and who != 'found':
            assert 'Earth answered!' not in labels and 'More questions' not in labels
            return
        assert 'Earth answered!' in labels and 'More questions' in labels
        tap('Earth answered!')
        if mode=='taps' and not args.baseline:
            assert evaluate('rehearsal.story.knowsKnock')
        assert ('tapped twice' if mode=='taps' else 'Voltara') in page.locator('#cardtext').inner_text()
        tap('Back')
        owner(who)

    # First visit, before the cadet sees the picture or hears from Earth.
    touch('jo')
    assert menu('first') == ['What was your first ship?', 'Why two taps?', 'How can I fly my ship?', 'Leave']
    tap('What was your first ship?')
    tap('Who flew with you?')
    assert ('Bea' in page.locator('#cardtext').inner_text()) == args.baseline
    tap('Leave')

    for when, mode in [('before','voice'),('after','taps'),('after-gift','voice')]:
        # A fresh story for each order, leaving the same cadet in the dock.
        state = dict(original, taken={'keepsake':True}, seenPhoto=True, gift=False)
        if when == 'before':
            state.update(answered(mode))
        seed(state)
        if when == 'before':
            check_radio('found',mode,'control')
            tap('Leave')
            use_card()
            tap('Not now')
            owner('found')
        use_card()
        tap('Give it back')
        tap('Tell me about it')
        tap('Keep it, Jo')
        owner('jo')
        if when == 'after':
            seed(answered(mode))
        else:
            reload()
        if when != 'after-gift':
            check_radio('jo',mode,when+'-kept')
        else:
            touch('jo')
            assert 'Earth answered!' not in menu('waiting-for-radio')
        tap('Tell me about it')
        tap('Yes, please')
        owner('gift')
        if when == 'after-gift':
            seed(answered(mode))
        else:
            reload()
        check_radio('gift',mode,when+'-gift')
        if not args.baseline:
            tap('The old photo')
            tap('Who took the picture?')
            assert 'Bea' in page.locator('#msg').text_content()
            if page.locator('#cardok').is_visible():
                page.locator('#cardok').tap()
                page.wait_for_timeout(250)
            touch('jo')
            tap('What should I look for?')
            assert 'river' in page.locator('#msg').text_content()
        print('PASS radio',when,'handover, single card, unchanged rewards')

    if args.baseline:
        return
    reload()
    touch('jo')
    tap('More questions')
    ordinary = menu('ordinary')
    assert {'What was your first ship?', 'How can I fly my ship?', 'Why two taps?', 'Back'} <= set(ordinary)
    tap('How can I fly my ship?')
    tap('What about my shield?')
    assert 'Tap Jo' in page.locator('#cardtext').inner_text()
    tap('Back')
    tap('More questions')
    tap('Why two taps?')
    tap('Leave')
    touch('calib')
    tap('Knock twice')
    assert evaluate('rehearsal.story.knocked')
    reload()
    touch('dock_mess')
    assert page.locator('.rm-mate:visible').inner_text() == 'Cadet Lou'
    photo('dining')
    touch('bea')
    tap('The old photo')
    tap('Can I take your picture?')
    assert 'you’ll be missing' in page.locator('#closeLook[open] #msg, #cardtext:visible').inner_text()
    invitation = menu('invitation')
    # The earlier guest treated "Take a photo" as a portable find.
    action = 'Set the timer' if 'Set the timer' in invitation else 'Take a photo'
    if action == 'Set the timer':
        assert invitation == [action, 'Maybe later']
    tap('Maybe later')
    assert evaluate('!rehearsal.story.newPhoto')
    page.reload(timeout=90000)
    page.wait_for_timeout(500)
    assert evaluate('!rehearsal.story.newPhoto && rehearsal.story.knocked')
    touch('bea')
    tap('The old photo')
    tap('Can I take your picture?')
    tap(action)
    photo('together')
    tap('Old photo')
    tap('New photo')
    tap('Leave')
    touch('mess_dock')
    reload()
    assert evaluate('rehearsal.story.newPhoto && !rehearsal.story.taken.copy')
    check_radio('gift','voice','after-photo')
    tap('Leave')
    assert not errors, errors
    print('PASS remembered taps, ship lesson, invitation deferred then taken, both photos without a copy')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('html',type=Path)
    parser.add_argument('--baseline',action='store_true',help='Expect the lost topics in the Cargo Lift guest')
    parser.add_argument('--out',type=Path)
    parser.add_argument('--width',type=int,choices=[390,768,1024],default=1024)
    args = parser.parse_args()
    if args.out:
        args.out.mkdir(exist_ok=True,parents=True)
    guest = args.html.read_bytes()

    class Guest(BaseHTTPRequestHandler):
        def do_GET(self):
            if self.path != '/':
                return self.send_error(404)
            self.send_response(200)
            self.send_header('Content-Type','text/html; charset=utf-8')
            self.send_header('Content-Length',str(len(guest)))
            self.end_headers()
            self.wfile.write(guest)

        def log_message(self, *args):
            pass

    with ThreadingHTTPServer(('127.0.0.1',0),Guest) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        page = browser.new_page(viewport=dict(width=args.width,height=844 if args.width==390 else 1792-args.width),
                                has_touch=True,is_mobile=args.width==390)
        page.goto('http://127.0.0.1:%d/'%server.server_port, timeout=90000)
        try:
            check(page,args)
        except Exception:
            if args.out:
                page.screenshot(path=args.out/'failure.jpg',quality=88)
            raise
        finally:
            browser.close()
            server.shutdown()
