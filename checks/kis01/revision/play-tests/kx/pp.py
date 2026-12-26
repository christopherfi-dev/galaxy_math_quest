"""Power Bay by touch. pp.py PORT OUT DEV PART(board|alloc|blocks|finds|doors) [calm]"""
import sys; sys.path.insert(0,sys.path[0]); from navkit import *
import os
import pst
port,out,dev,part=int(sys.argv[1]),*sys.argv[2:5]; calm='calm' in sys.argv; os.makedirs(out,exist_ok=True); bad=[]
W=lambda g:g.ev("rehearsal.engine.walkable(rehearsal.world.rooms[rehearsal.world.state.room],S.tally.x,S.tally.y)")
def ok(c,m):
    print(('ok   ' if c else 'FAIL ')+m,flush=True)
    if not c: bad.append(m)
say=lambda g:(g.text() or g.pic() or '').replace('\n',' ')
def tap(g,sel,n=0):
    b=g.p.locator('dialog[open] '+sel).nth(n)
    r=b.bounding_box(); w,h=SIZES[dev]
    b.tap(timeout=12000); g.w(130)
def fits(g,m):
    r=g.ev("""()=>{const d=document.querySelector('dialog[open]');if(!d)return null;const k=[...d.querySelectorAll('button')].filter(b=>b.offsetWidth&&!b.disabled);
      return [d.scrollWidth-d.clientWidth,k.filter(b=>{const r=b.getBoundingClientRect();return r.right>innerWidth+1||r.left<-1}).length]}""")
    if r and (r[0]>1 or r[1]): bad.append(m+' too wide '+str(r)); print('FAIL',m,r)
def home(g):
    for _ in range(4):
        cards(g); g.close()
        b=g.p.locator('dialog[open] button:visible',has_text='Back to the room')
        if b.count(): b.first.tap(); g.w(400)
        elif not g.ev("!!document.querySelector('dialog[open]')"): return
def look(g,sel): return g.ev("s=>rehearsal.engine.roomEls.ks_power.querySelectorAll(s).length",sel)
def inject(g): g.p.add_script_tag(content=pst.CODE)
with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port,scale=2 if dev!='land' else 1)
    if calm: g.p.emulate_media(reduced_motion='reduce')
    g.close(); go(g,'dock_nav'); g.ev(pst.IN); g.ev("()=>{kisTab.store('kis-fg-story-01',JSON.stringify(rehearsal.story));save()}"); load(g); cards(g); g.close()
    go(g,'nav_power'); ok(P(g)[0]=='power' and W(g),'in from Navigation '+str(P(g)))
    n0=g.ev('S.cards.length')
    if part=='board':
        g.spot('board'); g.w(300); print(say(g)[:120],g.buttons(),P(g)); g.shot('b0'); g.choose('Wire the lights'); g.w(300); fits(g,'board'); g.shot('b1')
        for row in range(2):
            d=[int(x) for x in g.p.locator('dialog[open] .contact.core').all_inner_texts()]; v=[n*10**(len(d)-1-i) for i,n in enumerate(d)]
            if not row:
                tap(g,'button:has-text("Switch on")'); ok(not g.ev('S.done.board'),'switch with no wires does nothing')
                for i,x in enumerate(v[::-1]): tap(g,f'[data-end="{-i-1}"]'); tap(g,f'[data-end="{x}"]')
                tap(g,'button:has-text("Switch on")'); g.shot('b2wrong'); ok(g.ev('rehearsal.story.powerWires.solved')==0,'crossed wires do not light it')
                for x in v: tap(g,f'[data-end="{x}"]')
            for i,x in enumerate(v): tap(g,f'[data-end="{-i-1}"]'); tap(g,f'[data-end="{x}"]')
            tap(g,'button:has-text("Switch on")'); g.w(300); ok(g.ev('rehearsal.story.powerWires.solved')==row+1,f'side {row+1} lit'); g.shot(f'b3side{row}')
            if not row:
                home(g); g.w(300); g.shot('b4room-one'); load(g); cards(g); g.close(); ok(g.ev('rehearsal.story.powerWires.solved')==1 and W(g),'one side still lit after a reload '+str(P(g)))
                g.spot('board'); g.w(300); print(g.buttons()); g.choose(next(b for b in g.buttons() if b not in OUT)); g.w(300); inject(g)
        b=g.p.get_by_role('button',name='Collect my battle card'); 
        if b.count(): b.first.tap(); g.w(900)
        home(g); g.w(1500); home(g); ok(g.ev('!!S.done.board'),'the wire board is done'); g.shot('b5room')
        load(g); home(g); ok(g.ev("S.cards.filter(c=>c.task==='board').length")==1,'one card for it'); g.spot('board'); g.w(300); print(say(g)[:100],g.buttons()); g.close()
    if part=='alloc':
        g.spot('alloc'); g.w(300); print(say(g)[:140],g.buttons(),P(g)); g.shot('a0'); g.choose(g.buttons()[0]); g.w(400); fits(g,'alloc'); g.shot('a1'); inject(g)
        cur=lambda:g.ev("GMQSwap.current(rehearsal.story.powerSwap).answer"); key=lambda k:tap(g,f'[data-swap="{k}"]')
        i=0
        while not g.ev('rehearsal.story.powerSwap.done') and i<8:
            a=str(cur()); 
            if i==0: key('1'); key('send'); ok(g.ev('rehearsal.story.powerSwap.stage')==0 and not g.ev('rehearsal.story.powerSwap.done'),'a wrong number stays'); g.shot('a2wrong'); [key('back') for _ in range(1) if g.p.locator('dialog[open] [data-swap="back"]').count() and g.ev('rehearsal.story.powerSwap.input')]
            for k in a: key(k)
            key('send'); i+=1
            if g.p.locator('dialog[open] [data-swap="next"]').count(): key('next')
        ok(g.ev('rehearsal.story.powerSwap.done'),'practice robots done'); g.shot('a3done')
        home(g); load(g); home(g); g.spot('alloc'); g.w(300); print(say(g)[:140],g.buttons()); g.choose(g.buttons()[0]); g.w(300); inject(g)
        if g.p.locator('dialog[open] [data-swap="mission"]').count(): key('mission')
        g.shot('a4crew')
        for b in range(5):
            key(f'bot{b}'); t=g.ev("GMQRadio.task(rehearsal.story.radioCrew).answer"); [key(k) for k in str(t)]; key('send')
            sp=g.ev(f"rehearsal.story.radioCrew.bots[{b}].split")
            if sp: [key(k) for k in str(t-sp['light'])]; key('send')
            ok(g.ev(f"!!rehearsal.story.radioCrew.bots[{b}].won"),f'robot {b+1} has power'); fits(g,'crew')
            if b==2:
                g.shot('a5mid'); home(g); g.shot('a6room-three'); load(g); home(g); ok(g.ev("rehearsal.story.radioCrew.bots.filter(b=>b.won).length")==3,'three still lit after a reload'); g.spot('alloc'); g.w(300); g.choose(g.buttons()[0]); g.w(300); inject(g)
            if g.p.locator('dialog[open] [data-swap="crew"]').count(): key('crew')
        g.shot('a7call'); key('voice'); g.w(500); g.shot('a8reply'); home(g); g.w(1200); home(g); ok(g.ev('!!S.done.alloc'),'the radio call is done'); g.shot('a9room'); load(g); home(g); ok(g.ev("S.cards.filter(c=>c.task==='alloc').length")==1,'one card for it'); g.spot('alloc'); g.w(300); print(say(g)[:140],g.buttons()); g.close()
    if part=='blocks':
        g.spot('blocks'); g.w(300); print(say(g)[:160],g.buttons(),P(g)); g.shot('c0'); g.choose('Test spare power'); g.w(400); fits(g,'blocks'); g.shot('c1'); inject(g)
        key=lambda k:tap(g,f'[data-air="{k}"]'); seen=0; reloaded=False
        key('7'); key('send'); ok(g.ev('rehearsal.story.emergencyPower.stage')==0,'a wrong total stays'); g.shot('c2wrong')
        INP="(f=>f?f.input:'')(GMQAir.prompt(rehearsal.story.emergencyPower).field)"
        while g.ev(INP): key('erase')
        for i in range(60):
            t=g.ev("(()=>{const d=rehearsal.story.emergencyPower,A=GMQAir,t=A.prompt(d);return {step:t.step,r:t.r,sent:d.sent.length,stage:d.stage,a:t.step==='load'?(t.need-A.value(t.tray))/t.unit:t.step==='tray'?A.value(t.tray):t.step==='break'?0:A.value(t.store)}})()") if g.ev('rehearsal.story.emergencyPower.stage')<6 else None
            if not t: break
            if t['sent']>seen:
                seen=t['sent']; g.shot('c3life'); home(g); g.w(300); g.shot('c4room-life'); load(g); home(g); ok(g.ev('rehearsal.story.emergencyPower.sent.length')==1 and not look(g,'.airFan'),'life support on, fan still, after a reload'); g.spot('blocks'); g.w(300); print(say(g)[:100],g.buttons()); g.choose('Keep testing'); g.w(300); inject(g)
            if t['step']=='break': key('break100' if t['r'] else 'break10'); continue
            [key(k) for k in ([str(t['a'])] if t['step']=='load' else str(t['a']))]; key('send'); fits(g,'air')
        ok(g.ev('rehearsal.story.emergencyPower.stage')==6,'both systems on'); g.shot('c5done'); g.w(500); home(g); g.w(1200); home(g); ok(g.ev('!!S.done.blocks'),'emergency power is done'); ok(look(g,'.airFan')>0,'the fan has its turning wheel'); g.shot('c6room')
        load(g); home(g); ok(g.ev("S.cards.filter(c=>c.task==='blocks').length")==1,'one card for it'); g.spot('blocks'); g.w(300); print(say(g)[:140],g.buttons()); g.close()
    if part=='finds':
        ids=lambda:g.ev("rehearsal.world.rooms.ks_power.spots.filter(p=>!p.when||p.when()).map(p=>p.id)")
        ok('plate' not in ids(),'no loose tile before the lights'); g.spot('fusebox'); g.w(300); print(say(g)[:100],g.buttons(),P(g)); g.shot('d0fuse'); g.choose('Look closer'); g.w(300); ok('black inside' in say(g),'fuse: '+say(g)[:70]); g.close()
        g.spot('fusebox'); g.choose('Press'); g.w(300); ok('stay off' in say(g),'press: '+say(g)[:60]); g.close()
        g.ev("()=>{const s=rehearsal.story;for(const k of ['fuse','wrench']){s.taken[k]=true;if(!s.pocket.includes(k))s.pocket.push(k)}kisTab.store('kis-fg-story-01',JSON.stringify(s));save()}"); load(g); home(g)
        def bag(k):
            g.p.tap('#packBtn'); g.w(500); it=g.p.locator(f'[data-inv="kis:{k}"]')
            for _ in range(8):
                if it.count(): break
                g.p.tap('[data-ipg="1"]'); g.w(200)
            it.first.tap(); g.w(250); g.p.tap('[data-iv="use"]'); g.w(400)
        bag('wrench'); g.spot('fusebox'); g.w(400); ok(not g.ev('!!rehearsal.story.fuse'),'wrench on the fuse box: '+say(g)[:80]); g.close()
        bag('fuse'); g.spot('fusebox'); g.w(400); ok(g.ev('!!rehearsal.story.fuse'),'fuse in: '+say(g)[:90]); g.shot('d1lit'); home(g); g.shot('d2room'); load(g); home(g); ok('plate' in ids(),'the tile shows after a reload')
        # A cadet already standing on the tile when it is lifted steps off it.
        g.spot('plate'); g.w(400); print(say(g)[:80],g.buttons(),P(g)); g.shot('d3tile'); g.close(); bag('wrench'); g.spot('plate'); g.w(500); ok(g.ev('!!rehearsal.story.taken.platechip'),'wrench on the tile: '+say(g)[:110]); g.shot('d4lift'); home(g); g.w(1200); home(g); g.shot('d5hole'); ok(W(g),'standing on floor '+str(P(g)))
        ok(not g.ev("rehearsal.engine.walkable(rehearsal.world.rooms.ks_power,1620,730)"),'nobody can stand on the hole'); load(g); home(g); ok(W(g),'same after a reload '+str(P(g)))
        g.spot('plate'); g.w(400); ok('Only dust' in say(g),'tile again: '+say(g)[:60]); g.close(); g.spot('display_power'); g.w(500); print('display',say(g)[:120],g.buttons(),P(g)); g.shot('d6parts'); home(g)
    if part=='doors':
        names=g.ev("rehearsal.world.rooms.ks_power.spots.map(p=>[p.id,p.name,!!p.exit])"); print(names)
        r=g.p.locator('.rm-stage').bounding_box(); g.shot('e0')
        for i in range(2):
            go(g,'power_nav'); ok(P(g)[0]=='nav' and W(g),'out '+str(P(g))); load(g); g.close(); go(g,'nav_power'); ok(P(g)[0]=='power' and W(g),'in '+str(P(g))); load(g); g.close(); ok(W(g),'reload inside the door '+str(P(g)))
        for q in ('Lamp Bot','robot'):
            g.p.evaluate("()=>0")
        b=g.ev("()=>{const e=[...rehearsal.engine.roomEls.ks_power.querySelectorAll('[data-prop],[data-art],[data-person]')].map(x=>x.dataset.prop||x.dataset.art||x.dataset.person);return e}"); print('things',b)
    ok(not g.errors,'page errors '+str(g.errors[:2])); print('PASS' if not bad else 'FAILED '+str(bad)); sys.exit(bool(bad))
