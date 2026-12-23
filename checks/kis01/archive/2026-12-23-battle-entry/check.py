"""Exercise the class client offline with a synthetic cadet. No server or real saves."""
from pathlib import Path
import shutil
import subprocess
from playwright.sync_api import sync_playwright

here = Path(__file__).resolve().parent
rev = 'bb59f3574b673799dc207798e59fab906b22fd36'
client = subprocess.check_output(['git', 'show', rev + ':docs/index.html'], cwd=here)
url = 'https://station.test/'

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    p = browser.new_page(viewport={'width': 1180, 'height': 820}, has_touch=True, offline=True)
    p.set_default_timeout(12000)
    p.route('**/*', lambda r: r.fulfill(body=client, content_type='text/html')
            if r.request.url == url else r.abort())
    p.goto(url)
    p.wait_for_timeout(750)

    def tap(selector):
        p.locator(selector).first.tap()
        p.wait_for_timeout(450)

    def check_fresh_cadet():
        state = p.evaluate('[tasksDone(), S.cards.length, batLeft(), NET.on]')
        assert state == [0, 0, 3, False], state

    print('Class client', rev, 'offline')
    if p.locator('#cadpick:visible').count():
        tap('#cadpick [data-cad="1"]')
    tap('#skipintro')
    if p.locator('#cadpick:visible').count():
        tap('#cadpick [data-cad="1"]')
    tap('#toy [data-ship="0"]')
    check_fresh_cadet()
    p.evaluate('readOk(true)')
    p.fill('#cmd', 'battle')
    p.press('#cmd', 'Enter')
    p.wait_for_selector('#trypr', timeout=30000)
    check_fresh_cadet()
    assert p.evaluate('S.room') == 'launch'
    print(p.inner_text('#toy'))
    assert not p.locator('#try,#trylive').count()
    p.evaluate('readOk(true)')
    p.wait_for_timeout(420)
    p.screenshot(path=here / 'training.jpg')
    tap('#trypr')
    frame = p.frame_locator('#gmqbattle iframe')
    frame.locator('#ogo').tap()
    hand = frame.locator('.hc.mine')
    hand.first.wait_for()
    check_fresh_cadet()
    print('Practice hand dealt:', hand.count(), 'cards. Still zero owned. Three battles left at start.')
    p.wait_for_timeout(650)
    p.screenshot(path=here / 'practice.jpg')

    # Isolated checks of the client rules. No invitations, login or server responses.
    for n in (0, 1, 14, 15):
        own = p.evaluate('''n => {
            const before = S.done;
            try {
                S.done = Object.fromEntries(TASKS.slice(0, n).map(t => [t[0], true]));
                return batOwnOk();
            } finally { S.done = before; }
        }''', n)
        assert own == (n == 15)
        print('Completed tasks', n, 'own deck unlocked', own)

    for mine, theirs in [(False, False), (True, False), (False, True), (True, True)]:
        buttons = p.evaluate('''([mine, theirs]) => {
            LIVE.sel = 'other';
            liveDraw({me:{own:mine}, here:[{id:'other',cadet:'Test',own:theirs}], live:true, left:3});
            return [!!$('liveinv'), !!$('liveinvfr')];
        }''', [mine, theirs])
        assert buttons == [True, mine or theirs], buttons
        print('Simulated room, qualified', mine, theirs, 'practice and friendly buttons', buttons)

    counts = p.evaluate('''() => {
        const state = {bat:{used:1}, log:[{what:'A'}, {what:'A'}, {what:'B'}]};
        const left = () => gmqBattleCount(state, 1).left;
        const results = [left()];
        state.secrets = ['find'];
        results.push(left());
        state.log.push({what:'Q', quest:true});
        results.push(left());
        state.belt = {pass:{sample:2}};
        return [...results, left()];
    }''')
    assert counts == [1, 2, 3, 4], counts
    print('One computer and one live spent, then third distinct job/find, quest, two belts:', counts)
    browser.close()
