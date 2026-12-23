"""Drive two fresh touch screens through a complete classmate battle on loopback."""
import argparse
from collections import Counter
from contextlib import contextmanager
import hashlib
from pathlib import Path
import shutil
import subprocess
import sys
import time
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
arg = argparse.ArgumentParser(description=__doc__)
arg.add_argument('--directory', type=Path, required=True)
arg.add_argument('--out', type=Path, required=True)
arg.add_argument('--php', default='php')
arg.add_argument('--friendly', action='store_true', help='Test mixed decks, reload and leaving instead')
args = arg.parse_args()
args.out.mkdir(parents=True, exist_ok=True)
errors, actions = [], Counter()


@contextmanager
def server():
    cmd = [sys.executable, '-B', '-u', str(HERE.parent / 'classmates.py'), '--directory',
           str(args.directory), '--php', args.php, '--port', '0']
    with subprocess.Popen(cmd, stdout=subprocess.PIPE, text=True) as proc:
        try:
            line = proc.stdout.readline()
            assert 'http://127.0.0.1:' in line, line
            yield line.split()[-1]
        finally:
            proc.send_signal(2)
            proc.wait(timeout=20)


def shot(p, key):
    p.screenshot(path=args.out / (key + '.jpg'), quality=72)
    assert not errors, errors


def until(p, predicate, arg=None):
    end = time.monotonic()+30
    while time.monotonic()<end:
        if p.evaluate(predicate, arg):
            return
        p.wait_for_timeout(120)
    raise AssertionError((predicate, arg, p.locator('body').inner_text()[-500:], errors))


def tap_spot(p, key):
    point = p.evaluate("""k => {
      const r = document.querySelector('.rm-stage').getBoundingClientRect();
      const [x, y, u, v] = rehearsal.world.here(k).box;
      return [r.x + (x + u) * r.width / 4000, r.y + (y + v) * r.height / 2250];
    }""", key)
    print('Walk',key,point,flush=True)
    p.touchscreen.tap(*point)
    if key == 'trainer':
        p.locator('#trylive').wait_for()
    else:
        until(p, 'name=>rehearsal.story.room===name && !rehearsal.engine.walking && !rehearsal.engine.busy',
                            arg=key.split('_')[1])
        p.wait_for_timeout(500)


def open_room(p):
    tap_spot(p, 'trainer')
    p.locator('#trylive').tap()
    print('Entering',p.evaluate('widget?.kind'), flush=True)
    until(p, 'LIVE.last?.ok && LIVE.on')


def player(browser, url, width, height):
    p = browser.new_page(viewport=dict(width=width, height=height), is_mobile=True, has_touch=True, service_workers='block')
    p.set_default_timeout(25000)
    p.on('pageerror', lambda error: errors.append(str(error)))
    p.on('request', lambda req: actions.update([req.post_data_json['action']]) if req.url == url+'classmates' else None)
    p.on('response', lambda r: errors.append(str(r.status)) if r.status >= 400 else None)
    # No internet and no real cadets. Only the private server is reachable.
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(url) else r.abort())
    p.goto(url+'Station.html', timeout=120000)
    print('Station loaded', width,flush=True)
    until(p, 'window.kisClassroom?.available')
    p.wait_for_timeout(700)
    assert p.evaluate('[NET.on, tasksDone(), S.cards.length, batLeft()]') == [False, 0, 0, 3]
    for door in ('dock_nav', 'nav_launch'):
        tap_spot(p, door)
    open_room(p)
    print(width, p.evaluate('LIVE.last.me.cadet'), 'arrived in the battle room', flush=True)
    return p


def frame(p):
    p.locator('#gmqbattle iframe').wait_for()
    return p.frames[-1]


def start(p):
    f = frame(p)
    f.locator('#ogo').tap()
    f.locator('.hc.mine').first.wait_for()
    return f


# Pick only visible controls. Prefer attacks and place damage on one remaining
# part, saving weapons until last. The in-game clock and animations run normally.
CHOOSE = (HERE / 'move.js').read_text()


def finish(pages):
    frames = list(map(frame, pages))
    end = time.monotonic()+480
    while time.monotonic() < end:
        assert not errors, errors
        if all(f.locator('#goback:visible').count() for f in frames):
            return
        for i, f in enumerate(frames):
            target = f.evaluate(CHOOSE)
            if not target:
                continue
            f.locator(target).tap(timeout=5000)
            if target.startswith('.hc'):
                f.locator('#playit').tap()
                print('Card played by seat',i,'in round',f.evaluate('GMQB.U.S.round'), flush=True)
        pages[0].wait_for_timeout(140)
    raise AssertionError('Battle did not finish')


def practice(a,b):
    a.locator('[data-mate]').tap()
    assert not a.locator('#liveinvfr').count()
    shot(a, '01-beginners')
    a.locator('#liveinv').tap()
    b.locator('#liveyes').wait_for()
    shot(b, '02-invite')
    b.locator('#liveyes').tap()
    for p in (a,b):
        f = frame(p)
        f.locator('#ogo').wait_for()
        assert f.evaluate('window.GMQ_OWN.live.deck === "practice" && GMQ_OWN.live.seconds === 60')
        assert p.evaluate('[NET.on, batLeft(), S.cards.length]') == [False,2,0]
    for p in (a,b):
        start(p)
    shot(a, '03-seat-zero')
    shot(b, '04-seat-one')
    finish([a,b])
    result = [p.evaluate('[LIVE.over.winner,LIVE.over.rounds,LIVE.over.record.moves]') for p in (a,b)]
    assert result[0] == result[1]
    winner, rounds, moves = result[0]
    assert {m['seat'] for m in moves} == {0,1} and not any(m.get('timeout') for m in moves)
    assert [m['n'] for m in moves] == list(range(len(moves)))
    print('Both seats recorded',len(moves),'matching moves,',rounds,'rounds. Winner by seat',winner, flush=True)
    for i,p in enumerate((a,b)):
        shot(p, '05-end-'+str(i))
        assert p.evaluate('LIVE.over.result') == ('tie' if winner == -1 else 'won' if winner == i else 'lost')
        frame(p).locator('#goback').tap()
        until(p, '!GMQBattleOwn.isOpen() && !widget')
        assert p.evaluate('[NET.on, batLeft(), S.cards.length, rehearsal.story.room]') == [False,2,0,'launch']
    shot(a, '06-return')


def friendly(a,b):
    # A fixture tests the 15-task gate, equipment and copies. Moves and scores
    # still go via the two actual pages and the unmodified GMQ live rules.
    a.evaluate("""() => {
        S.done = Object.fromEntries(TASKS.map(([id]) => [id, true]));
        S.parts = [...PARTS];
        S.pv = Object.fromEntries(PARTS.map((part,k) => [part, {i:[0,1,2,3,1][k]}]));
        S.cards = ['A13','A13'].map(id=>({...GMQCards.record(id,'Synthetic test.'),unseen:0}));
        S.packSeed = 7003;
        save();
    }""")
    until(a, 'LIVE.last?.me.own')
    a.locator('[data-mate]').tap()
    a.locator('#liveinvfr').wait_for()
    shot(a, '07-friendly')
    a.locator('#liveinvfr').tap()
    b.locator('#liveyes').tap()
    for i,p in enumerate((a,b)):
        f = frame(p)
        f.locator('#ogo').wait_for()
        assert f.evaluate('GMQ_OWN.live.deck') == 'own'
        seats = f.evaluate('GMQ_OWN.live.own')
        assert seats[0]['cards']==['A13','A13'] and seats[1]==dict(practice=True)
        assert [(c['hp'],c['ap']) for c in seats[0]['ship']]==[(23,0),(15,5),(40,5),(15,20),(25,5)]
        shot(p, '08-fitted' if i==0 else '09-standard')
    fs = list(map(start,(a,b)))
    first = next(f for f in fs if f.evaluate("GMQB.U.phase==='pick'"))
    first.locator('.hc.mine').first.tap()
    first.locator('#playit').tap()
    for p in (a,b):
        until(p,'GMQBattleOwn.liveState().seen >= 1')
    before = b.evaluate('LIVE.bid')
    b.reload(timeout=120000)
    b.get_by_role('button',name='Back to my battle').wait_for()
    shot(b, '10-rejoin')
    b.get_by_role('button',name='Back to my battle').tap()
    fb = frame(b)
    fb.locator('#ogo').tap()
    # A slow reload can cross the 20-second away threshold. The game may
    # resume on a choice of parts, when the cards are intentionally hidden.
    until(fb, 'GMQB.LV.begun && GMQB.LV.list.length >= 1')
    until(b,'GMQBattleOwn.liveState().seen >= 1')
    assert b.evaluate('LIVE.bid')==before and b.evaluate('batLeft()')==2
    fa = frame(a)
    before_leave = fa.evaluate('GMQB.LV.list.length')
    b.once('dialog',lambda d: d.accept())
    fb.locator('#bnew').tap()
    until(b,'!GMQBattleOwn.isOpen()')
    until(a,'LIVE.foeGone')
    deadline = time.monotonic()+100
    while not fa.evaluate('n=>GMQB.LV.list.slice(n).some(m=>m.seat===1&&m.timeout)',before_leave):
        if time.monotonic()>deadline:
            raise AssertionError('No computer move after Leave')
        target = fa.evaluate(CHOOSE)
        if target:
            fa.locator(target).tap()
            if target.startswith('.hc'):
                fa.locator('#playit').tap()
        a.wait_for_timeout(200)
    shot(a,'11-away')
    a.once('dialog',lambda d: d.accept())
    fa.locator('#bnew').tap()
    until(a,'!GMQBattleOwn.isOpen()')
    for i,p in enumerate((a,b)):
        assert p.evaluate('[NET.on,batLeft(),S.cards.length,rehearsal.story.room]') == [False,2,2 if i==0 else 0,'launch']
    print('Mixed friendly decks, five fitted parts, resume after a move, computer takeover and both returns checked.')


with server() as url, sync_playwright() as pw:
    print('Station.html',hashlib.sha256((args.directory/'Station.html').read_bytes()).hexdigest(),flush=True)
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    a = player(browser,url,1180,820)
    b = player(browser,url,768,1024)
    try:
        (friendly if args.friendly else practice)(a,b)
        print('Server requests',dict(actions), 'Errors',errors,flush=True)
        assert not errors
    except Exception:
        for i,p in enumerate((a,b)):
            p.screenshot(path=args.out / f'failed-{i}.jpg', quality=70)
        raise
    finally:
        browser.close()
