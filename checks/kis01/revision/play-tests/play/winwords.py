"""The two new battle sentences on screen, in one short battle. winwords.py PORT OUT DEV"""
import sys; sys.path.insert(0,sys.path[0]); from ln import *
with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port,scale=2); g.close(); go(g,'dock_mess','mess_survey','survey_launch'); g.spot('trainer'); g.w(900)
    g.p.get_by_role('button',name='The practice deck').first.tap(); g.w(1500); f=next(f for f in g.p.frames if f.evaluate("!!document.getElementById('ogo')")); f.locator('#ogo').tap(); g.w(1500)
    # Your shield is a card's, exactly as strong as the hit. The enemy has one part with 1 heart and no shield.
    f.evaluate("""()=>{const G=GMQB,S=G.U.S,p=S.P[0],all=[...p.deck,...p.hand],id=all.find(x=>G.B.card(x).name==='Spark Shot')||all.find(x=>G.B.card(x).type==='attack');const d=p.deck.indexOf(id);if(d>=0){const h=p.hand[0];p.hand[0]=id;p.deck[d]=h}
      window.SAID=[];new MutationObserver(()=>{const t=document.body.innerText;for(const s of ['Nothing gets through.','The rest goes through.'])if(t.includes(s)&&!SAID.includes(s))SAID.push(s)}).observe(document.body,{subtree:true,childList:true,characterData:true});
      let once=false;window.TICK=setInterval(()=>{const c=S.cur;if(!once&&c&&c.through&&c.through[0]>0){once=true;p.shield=c.through[0];p.cm=true;p.skind=null}
        const e=S.P[1];e.shield=0;e.cm=false;e.parts.forEach((q,i)=>{if(i!==3&&q.hp>0)q.hp=0});if(e.parts[3].hp>1)e.parts[3].hp=1},4)}""")
    at=f.evaluate("GMQB.U.S.P[0].hand.findIndex(x=>GMQB.B.card(x).name==='Spark Shot')"); at=max(at,0); f.locator('#tray .dc, #tray .card, #tray [data-h]').nth(at).tap(); g.w(900)
    f.get_by_role('button',name='Give this order').first.tap(timeout=4000); shot=False
    for _ in range(170):
        if not shot and 'Nothing gets through.' in f.evaluate("SAID"): g.shot('whole'); shot=True
        b=f.locator('#goback')
        if b.count() and b.is_visible(): break
        g.w(100)
    said=f.evaluate("SAID"); g.w(400); g.shot('win'); f.locator('#goback').tap(timeout=4000); g.w(900); m=g.ev("[...document.querySelectorAll('body *')].filter(e=>e.children.length===0&&e.offsetParent&&/back in the Launch Bay/.test(e.textContent)).map(e=>e.textContent)[0]"); g.shot('back')
    good=said==['Nothing gets through.'] and (m or '').startswith('You won! You are back in the Launch Bay. You have 2 practice battles left.') and not g.errors
    print(said,m,g.errors); print('PASS' if good else 'FAILED'); sys.exit(not good)
