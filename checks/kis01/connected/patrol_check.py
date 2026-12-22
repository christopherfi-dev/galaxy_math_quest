"""Touch trials for Nia's safety test. Called from check.py with the real walking route."""
def tap_in_motion(p,b):
    box=b.bounding_box()
    p.touchscreen.tap(box['x']+box['width']/2,box['y']+box['height']/2)
    p.wait_for_timeout(110)

def save_one(p):
    if not p.locator('.patrol').count():
        p.locator('#numbers button').nth(0).tap()
        return 0
    if p.locator('.untimed').is_visible():p.locator('.untimed').tap()
    b=next(b for b in p.locator('.space button').all() if int(b.inner_text())%2)
    tap_in_motion(p,b)
    assert b.is_disabled()
    return p.evaluate('rehearsal.story.cannon.lit[0]')

def patrol(p,photo,btn,touch,reset,stand,inspect,state,reward):
    board=p.locator('.patrol .space')
    def group():
        return [(int(b.inner_text()),b) for b in board.locator('button').all()]
    def fire(parity):
        n,b=next((n,b) for n,b in group() if n%2==parity and b.is_enabled())
        tap_in_motion(p,b)
        assert str(n) in p.locator('.patrol .reply').inner_text()
    def advance():
        p.locator('.patrol .next').tap()
        p.wait_for_timeout(120)
    def keep():
        old=state()
        btn('Back to Launch Bay')
        p.reload(timeout=120000);reset();stand();touch('drones')
        assert state()==old
        if p.locator('.untimed').is_visible():btn('Play without a timer')
    btn('Start timer')
    inspect('timed')
    p.wait_for_timeout(1150)
    btn('Help');held=state()['remaining']
    assert 0<held<14900
    p.wait_for_timeout(1200)
    assert state()['remaining']==held
    btn('Back to the test')
    btn('Turn timer off')
    data=state()
    assert len(set(data['nums']))==36 and sorted(sum(data['groups'],[]))==list(range(36))
    print('All 36 original numbers present. Prior hits',data['lit'])
    assert len(group())==6 and not data.get('open')
    def positions():return [b.bounding_box()['x'] for n,b in group()]
    x=positions();p.wait_for_timeout(430)
    assert max(abs(a-b) for a,b in zip(x,positions()))>1
    fire(1);inspect('odd')
    keep()
    fire(0);inspect('held')
    assert state()['mistake'] and not any(b.is_enabled() for n,b in group())
    keep();advance()
    assert state()['round']==0 and set(state()['lit'])==set(data['lit'])-set(data['groups'][0])
    advance();inspect('miss')
    assert 'flew past' in state()['mistake']
    advance()
    btn('Help');inspect('help');btn('Back to the test')
    btn('Pause motion');x=positions();p.wait_for_timeout(320)
    assert positions()==x
    btn('Move targets')
    btn('Use timer')
    counts=[]
    for i in range(6):
        assert state()['round']==i
        assert state()['timed'] and p.locator('.seconds').inner_text() in ('15 s left','14 s left','13 s left')
        action=p.locator('.patrol .next')
        assert action.inner_text()==('Finish the test' if i==5 else 'Finished! Next group')
        assert action.bounding_box()['width']>=board.bounding_box()['width']-1
        total=sum(n%2 for n,b in group())
        counts.append(total)
        if not total:inspect('no-shot')
        for j in range(sum(n%2 for n,b in group() if b.is_enabled())):fire(1)
        assert sum(b.is_disabled() for n,b in group())==total
        advance()
        if i<5:assert state()['round']==i+1 and not state().get('mistake')
    assert sorted(counts)==[0,2,3,3,4,4]
    assert state()['open'] and state().get('tested') and len(state()['lit'])==16
    assert all(state()['nums'][i]%2 for i in state()['lit'])
    photo('homeward');p.wait_for_timeout(1700);inspect('stars')
    stars=board.locator('section')
    assert stars.first.inner_text().split()==['ODD','codes','16','targets','hit']
    assert stars.last.inner_text().split()==['EVEN','codes','20','ships','safe']
    assert not p.locator('.patrol .next').is_visible()
    assert state()['tested'] and board.locator('.rangeStar').count()==2
    assert p.evaluate("S.cards.length===1&&S.cards[0].task==='drones'")
    btn('Collect my battle card');reward()
    p.reload(timeout=120000);reset();stand();touch('drones')
    assert p.evaluate('S.cards.length===1&&S.done.drones')
    inspect('revisit')
    assert 'Fire again' not in p.locator('.patrol').inner_text()
    btn('Practise again');btn('Play without a timer')
    fire(1);btn('Back to Launch Bay');stand()
    touch('drones');btn('Resume practice');btn('Play without a timer')
    assert len(state()['practice']['lit'])==1 and state()['tested']
    btn('Back to Launch Bay');stand()
    assert p.evaluate('S.cards.length===1&&S.done.drones')
    assert p.evaluate('rehearsal.engine.roomEls.ks_launch.querySelectorAll("[data-prop=drones] .rangeStar").length===2')
    print('Passed timed groups',counts,'and replay. Both stars, one card, no launch or part credit.')
