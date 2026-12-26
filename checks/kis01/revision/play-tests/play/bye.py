import sys; sys.path.insert(0,sys.path[0]); from kit import *
BYE=OUT[4:]
with sync_playwright() as pw:
    g=Play(pw,sys.argv[1],sys.argv[2]); g.close(); words=[]
    for k in range(5):
        g.spot('jo'); a=g.buttons()[-1]; g.choose('Other questions'); b=g.buttons()[-1]; g.choose('How can I fly my ship?'); c=g.buttons()[-1]; words.append(a); assert a==b==c and a in BYE,(a,b,c); g.close()
    print('chats',words); assert all(x!=y for x,y in zip(words,words[1:]))
    m=g.ev("(m=>[m.x,m.y-90])(rehearsal.engine.matesAt().find(m=>m.id==='worker'))"); g.tapxy(*m); g.w(600); print('Sam',g.text()[:60],g.buttons()); assert g.buttons()[-1] in BYE; g.shot('sam'); g.close()
    assert g.ev("document.getElementById('log').innerText.trim()")==''
    g.spot('cap'); print(g.buttons()); assert g.buttons()[-1]=='Leave it there'; g.choose('Take'); g.close()
    g.spot('supply_a'); assert g.buttons()[-1]=='Leave'; g.close()
    g.spot('jo'); g.close(); g.p.get_by_role('button',name='Bag',exact=True).tap(); g.w(500); g.shot('bag')
    t=g.ev("[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.innerText.trim())"); assert not any(w in t for w in BYE); assert not g.errors,g.errors; print('PASS')
