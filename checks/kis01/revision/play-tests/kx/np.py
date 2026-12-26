"""Navigation Bay, played by touch: load the lift in two visits, a wrong total, the lift leaves, every door both ways,
the chair, the bolt, the drawer, with a true reload at each step. np.py PORT OUT DEV PART(a|b)"""
import sys; sys.path.insert(0,sys.path[0]); from navkit import *
import os
port,out,dev,part=int(sys.argv[1]),*sys.argv[2:5]; os.makedirs(out,exist_ok=True)
def ok(c,m):
    print(('ok   ' if c else 'FAIL ')+m,flush=True)
    if not c: bad.append(m)
bad=[]
W=lambda g:g.ev("rehearsal.engine.walkable(rehearsal.world.rooms[rehearsal.world.state.room],S.tally.x,S.tally.y)")
AT="""()=>[...rehearsal.engine.roomEls.ks_nav.querySelectorAll('[data-prop^="freight-"]')].map(e=>[+e.dataset.prop.slice(8),e.offsetLeft,e.offsetTop])"""
def crate(g,i): g.p.locator(f'[data-crate="{i}"]').first.tap(); g.w(120)
def total(g,n):
    g.p.locator('[data-unit="clear"]').first.tap()
    for c in str(n): g.p.locator(f'[data-unit="{c}"]').first.tap()
def onlift(g): return sorted(i for i,x,y in g.ev(AT) if x<700)
def say(g): return (g.text() or g.pic() or '')
with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port,scale=2 if dev!='land' else 1); g.close(); go(g,'dock_nav'); ok(P(g)[0]=='nav' and W(g),'walk in from the Dock '+str(P(g)))
    if part=='a':
        g.spot('nav_power'); g.w(300); ok('Load the lift' in g.buttons(),'the way to Power is blocked by the crates'); g.close()
        g.spot('cargo'); g.choose('Load the lift'); g.w(500)
        ex=g.ev("()=>{const w=[...document.querySelectorAll('[data-crate]')].map(b=>[+b.dataset.crate,+b.querySelector('b').textContent.match(/\\d+/)[0],!!b.querySelector('em')]);const need=w.filter(a=>a[2]),rest=w.filter(a=>!a[2]);let hit;(function f(s,k,t){if(hit)return;if(s.length===7){if(t===30)hit=s;return}for(let i=k;i<rest.length;i++)f([...s,rest[i]],i+1,t+rest[i][1])})(need,0,need.reduce((a,b)=>a+b[1],0));return hit.map(a=>a[0])}")
        print('load',ex)
        for i in ex[:3]: crate(g,i)
        g.shot('1panel'); g.p.locator('.sr-exit').first.tap(); g.w(500); g.close(); g.shot('2three')
        ok(onlift(g)==sorted(ex[:3]),'three chosen crates stand on the lift'); ok(g.ev("document.querySelector('[data-load-count]').textContent")=='3 / 7','lift says 3 / 7')
        load(g); g.close(); ok(onlift(g)==sorted(ex[:3]) and W(g),'the same after a reload'); 
        g.spot('cargo'); g.w(300); print(say(g)[:80].replace('\n',' '))
        if 'Load the lift' in g.buttons(): g.choose('Load the lift'); g.w(300)
        crate(g,ex[2]); g.p.locator('.sr-exit').first.tap(); g.w(400); g.close(); ok(onlift(g)==sorted(ex[:2]),'one taken off goes back to the trolley'); g.shot('3two')
        g.spot('cargo'); g.w(300)
        for i in ex[2:]: crate(g,i)
        total(g,29); g.p.locator('.sr-main').first.tap(); g.w(500); ok(not g.ev('rehearsal.story.loaded'),'a wrong total does not send it')
        g.p.locator('.sr-exit').first.tap(); g.w(400); g.close(); ok(len(onlift(g))==7,'seven on the lift'); g.shot('4seven')
        g.spot('cargo'); g.w(300); total(g,30); g.p.locator('.sr-main').first.tap(); g.w(500); ok(g.ev('rehearsal.story.loaded'),'30 tons sends it'); g.shot('5sent')
        g.p.locator('.sr-main').first.tap()
        for i in range(16):
            g.w(110)
            if i%3==0 and g.ev("!document.querySelector('dialog[open]')"): g.shot(f'6go-{i:02}')
        cards(g); g.w(800); cards(g); g.close(); g.shot('7clear')
        ok(sorted(i for i,_,_ in g.ev(AT))==sorted(set(range(11))-set(ex)),'the other four wait on the trolley'); ok(not g.ev("!!rehearsal.engine.roomEls.ks_nav.querySelector('[data-prop=scale]')"),'the lift has gone')
        load(g); cards(g); g.close(); ok(W(g) and len(g.ev(AT))==4,'the same after a reload '+str(P(g)))
        g.spot('cargo'); g.w(300); ok('7 crates are on your ship' in say(g),'trolley: '+say(g)[:70].replace('\n',' ')+' '+str(P(g))); g.shot('8after'); g.close()
        go(g,'nav_power'); ok(P(g)[0]=='power' and W(g),'through to Power '+str(P(g))); go(g,'power_nav'); ok(P(g)[0]=='nav' and W(g),'and back '+str(P(g))); g.shot('9back')
        go(g,'nav_dock'); ok(P(g)[0]=='dock','West door past the parked trolley'); go(g,'dock_nav'); ok(P(g)[0]=='nav','and back')
    else:
        g.spot('chair'); g.w(300); g.choose('Sit down'); g.w(900); ok('spin round' in say(g),'sit: '+say(g)[:60]); g.close()
        g.spot('chair'); g.choose('Take'); g.w(300); print('take',say(g)[:80]); g.close()
        g.spot('chair'); g.choose('Push'); g.w(900); ok('bolt lies on the floor' in say(g),'push: '+say(g)[:70]); g.shot('b1push'); g.close(); load(g); g.close(); ok(W(g),'reload beside the pushed chair'); g.shot('b2bolt')
        g.spot('bolt'); g.w(300); print('bolt',say(g)[:80],g.buttons(),P(g)); g.shot('b3at-bolt'); g.choose('Take'); g.w(700); cards(g); g.close(); ok(g.ev('!!rehearsal.story.taken.bolt'),'bolt taken'); 
        g.w(1500); cards(g); g.close(); g.spot('chair'); g.w(400); print('chair after',P(g),say(g)[:80].replace('\n',' '),g.buttons()); g.shot('b3x'); g.choose('Push'); g.w(400); ok('bump against the wall' in say(g),'push again: '+say(g)[:60]); g.shot('b4gone'); g.close()
        g.spot('drawer'); g.w(300); ok('thin slot' in say(g),'drawer shut: '+say(g)); g.shot('b5shut'); g.close()
        g.ev("()=>{rehearsal.story.drawer=true;kisTab.store('kis-fg-story-01',JSON.stringify(rehearsal.story));save()}"); load(g); g.close()
        g.spot('drawer'); g.w(300); ok('star chart' in say(g),'drawer open: '+say(g)[:60]); g.shot('b6open'); g.choose('Take'); g.w(700); cards(g); g.close(); ok(g.ev('!!rehearsal.story.taken.chart'),'chart taken'); g.shot('b7empty')
        load(g); cards(g); g.close(); g.spot('drawer'); g.w(300); print('drawer again',say(g)[:80]); g.close()
        for d,b,to in (('nav_launch','launch_nav','launch'),('nav_dock','dock_nav','dock')):
            go(g,d); ok(P(g)[0]==to and W(g),d+' '+str(P(g))); load(g); g.close(); go(g,b); ok(P(g)[0]=='nav' and W(g),b+' '+str(P(g))); g.shot('b8'+b)
    ok(not g.errors,'page errors '+str(g.errors[:2])); print('PASS' if not bad else 'FAILED '+str(bad)); sys.exit(bool(bad))
