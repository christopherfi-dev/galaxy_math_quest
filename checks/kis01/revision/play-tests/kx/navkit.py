"""Shared bits for the Navigation Bay tests."""
import sys; sys.path.insert(0,'@WORK@/play'); from kit import *
SIZES['marc']=(308,483)
_choose=Play.choose
def choose(s,name):
    # A button that is still counting its reading time changes its own words. Wait for it, as a child must.
    import re
    if re.search(r' in \d+s$',name): s.p.locator('#cardok').first.tap(timeout=20000); s.w(400); return
    return _choose(s,name)
Play.choose=choose
def go(g,*path):
    for d in path:
        r=g.ev('rehearsal.story.room')
        for _ in range(4):
            g.close(); g.spot(d); g.w(500)
            if g.ev('rehearsal.story.room')!=r: break
        else: raise SystemExit('door '+d+' from '+r)
    g.close()
P=lambda g:g.ev("[rehearsal.story.room,Math.round(S.tally.x),Math.round(S.tally.y),S.tally.face]")

def cards(g):
    """Take any new cards the way a child does. Each button wakes after its reading time."""
    for _ in range(12):
        a=g.p.get_by_role('button',name='Add to my cards')
        for _ in range(45):
            if a.count() and a.first.is_visible(): break
            g.w(100)
        else: return
        for _ in range(40):
            if a.first.is_enabled(): break
            g.w(300)
        a.first.tap(); g.w(1300)
def load(g):
    g.p.reload(timeout=90000)
    for _ in range(200):
        if g.ev("()=>{try{return typeof rehearsal!=='undefined'&&typeof READ!=='undefined'}catch(e){return false}}"): break
        g.w(150)
    else: print('PAGE DID NOT START',g.errors[-3:],g.ev("[document.readyState,document.body&&document.body.innerText.slice(0,200),localStorage.length]"),flush=True); raise SystemExit(3)
    g.w(1300)
