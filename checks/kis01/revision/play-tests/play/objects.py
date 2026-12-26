"""Every Survey object before and after use, then a reload."""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,out=sys.argv[1:3]
with sync_playwright() as pw:
    g=Play(pw,dev,out)
    def bag(k,how='use'):
        g.p.locator('#packBtn').tap(); g.w(300)
        it=g.p.locator(f'[data-inv="kis:{k}"]')
        for _ in range(8):
            if it.count(): break
            g.p.locator('[data-ipg="1"]').tap(); g.w(150)
        it.first.tap(); g.w(200); g.p.locator(f'[data-iv="{how}"]').tap(); g.w(300)
    def say(t): print('  ',t,'|',(g.text() or 'PICTURE '+g.pic())[:150].replace('\n',' / '),'|',g.buttons())
    def st(): return g.ev("[rehearsal.story.room,rehearsal.story.pocket,rehearsal.story.unwrapped,rehearsal.story.shared,rehearsal.story.tilted,rehearsal.engine.busy]")
    g.spot('dock_mess'); g.close(); g.spot('fridge'); say('fridge')
    for b in ('Yes, take it',):
        if b in g.buttons(): g.choose(b)
    g.close(); g.spot('mess_survey'); g.close(); g.shot('1-arrive')
    g.spot('kit'); say('kit'); g.shot('2-kit'); g.choose('What’s for lunch?'); say('lunch'); g.close()
    g.spot('parcel'); say('bag'); g.choose('Ask about the knot'); g.choose('Can I have the string?'); say('string'); g.shot('3-unwrapped'); g.choose('Leave'); g.close(); g.shot('4-string-left')
    g.spot('parcel'); say('bag again'); g.choose('Take'); say('took'); g.close(); g.shot('5-string-gone')
    bag('mustard'); g.spot('kit'); say('mustard to kit')
    for b in ('Share',):
        if b in g.buttons(): g.choose(b); say('shared')
    g.close(); g.shot('6-shared'); g.spot('parcel'); say('sandwich'); g.close()
    g.spot('sample'); say('jar'); g.shot('7-jar')
    for b in g.buttons():
        if 'ilt' in b: g.choose(b); say('tilt'); g.shot('8-jar-tilted'); break
    g.close(); g.shot('9-jar-after')
    # small pencil: tap its middle
    x=g.ev("(rehearsal.world.here('pencil')||{}).box"); print('pencil box',x)
    g.spot('pencil'); say('pencil'); g.shot('10-pencil')
    for b in g.buttons():
        if b.startswith('Take') or b=='Yes, take it': g.choose(b); say('took'); break
    b=g.p.locator('dialog[open]').get_by_role('button',name='Take',exact=True)
    if b.count(): b.first.tap(); g.w(400); say('took')
    g.close(); g.shot('11-pencil-gone')
    g.spot('survey_grille'); say('grille'); g.shot('12-grille')
    for b in ('Look closer','Listen','Lift','Push'):
        if b in g.buttons(): g.choose(b); say(b)
    g.close(); g.spot('starmap'); say('star map'); g.shot('13-starmap'); g.close()
    a=st(); g.p.reload(timeout=90000); g.w(1500); g.close(); b=st(); print('reload same',a==b,b); g.shot('14-reload')
    print('errors',g.errors)
