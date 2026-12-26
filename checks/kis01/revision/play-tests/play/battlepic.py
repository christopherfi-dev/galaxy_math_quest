"""The three battle pictures: shield name while placing a hit, GIVE IT UP, cannot defend. battlepic.py PORT OUT DEV"""
import sys; sys.path.insert(0,sys.path[0]); from ln import *
with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port,scale=2); g.close(); go(g,'dock_mess','mess_survey','survey_launch'); g.spot('trainer'); g.w(900)
    g.p.get_by_role('button',name='The practice deck').first.tap(); g.w(1500)
    f=next(f for f in g.p.frames if f.evaluate("!!document.getElementById('ogo')")); f.locator('#ogo').tap(); g.w(1500)
    # Your first shield is broken and you hold Meteor Net (block 20). The enemy's 30 beats it, so you place what gets through.
    print(f.evaluate("""()=>{const G=GMQB,S=G.U.S,p=S.P[0],all=[...p.deck,...p.hand],id=all.find(x=>G.B.card(x).name==='Meteor Net');p.shield=0;S.P[1].shield=100;p.parts[3].hp=5;
      const d=p.deck.indexOf(id);if(d>=0){const h=p.hand[0];p.hand[0]=id;p.deck[d]=h}return p.hand.map(x=>G.B.card(x).name)}""")); at=f.evaluate("GMQB.U.S.P[0].hand.findIndex(x=>GMQB.B.card(x).name==='Meteor Net')")
    c=f.locator('#tray .dc, #tray .card, #tray [data-h]'); print(c.count(), f.evaluate("document.getElementById('tray').innerHTML.replace(/<svg.*?<.svg>/gs,'').slice(0,400)")); g.shot('tray')
    c.nth(at).tap(); g.w(900); print(f.evaluate("[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.id+':'+b.innerText.trim()).join('|')")); g.shot('order')
    f.get_by_role('button',name='Give this order').first.tap(timeout=4000)
    for _ in range(60):
        if f.evaluate("GMQB.U.phase")=='alloc': break
        g.w(300)
    g.w(900); print(f.evaluate("GMQB.U.phase")); g.shot('hit0')
    r=f.locator('.rule').nth(3).bounding_box(); g.p.touchscreen.tap(r['x']+r['width']/2,r['y']-60 if dev!='phone' else r['y']-25); g.w(400); g.shot('hit')
    b=f.evaluate("""()=>{const st=document.getElementById('stage').getBoundingClientRect(),n=[...document.querySelectorAll('.sht')].map(e=>e.closest('g').getBoundingClientRect()).filter(r=>r.width)[0],
      rule=[...document.querySelectorAll('.rule')].map(e=>{const a=e.getBoundingClientRect(),q=e.previousElementSibling.previousElementSibling.getBoundingClientRect();return [Math.round(a.left-q.left),Math.round(q.right-a.right),Math.round(st.bottom-q.bottom)]});return {name:[Math.round(n.top-st.top),Math.round(n.bottom-st.top)],rule,arm:getComputedStyle(document.querySelector('.armbox')).animationName}}"""); print(b,g.errors)
    # Every end part gets a block, so a sum stands above it. No white line may cross a sum.
    f.get_by_role('button',name='Take all back').tap(); g.w(300)
    for n in (0,3):
        for _ in range(2):
            b=f.get_by_role('button',name='Break a block')
            if b.is_enabled(): b.tap(); g.w(200)
        g.w(100)
        q=f.locator('.rule').nth(n).bounding_box(); g.p.touchscreen.tap(q['x']+q['width']/2,q['y']-(60 if dev!='phone' else 25)); g.w(300)
    over=f.evaluate("""()=>{const box=e=>e.getBoundingClientRect(),sums=[...document.querySelectorAll('.al')].map(e=>box(e.previousElementSibling)),lines=[...document.querySelectorAll('#stage path[stroke="#e0f2fe"]')];
      let hits=0;for(const l of lines){const m=l.getScreenCTM();for(let d=0,n=l.getTotalLength();d<=n;d+=2){const p=l.getPointAtLength(d).matrixTransform(m);for(const s of sums)if(p.x>s.left&&p.x<s.right&&p.y>s.top&&p.y<s.bottom)hits++}}return [sums.length,lines.length,hits]}"""); print('sums, crack lines, crossings',over); g.shot('sums')
    good=over[0]>=2 and over[2]==0 and not g.errors; print('PASS' if good else 'FAILED'); sys.exit(not good)
