"""Tap what moved, read the new words, and open an older save. looks.py DEV PORT OUT"""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,port,out=sys.argv[1],int(sys.argv[2]),sys.argv[3]
only=sys.argv[4].split(',') if len(sys.argv)>4 else None
def on(r): return not only or r in only
import os; os.makedirs(out,exist_ok=True)
def go(g,r,x,y,more='{}',layout=None):
    g.ev("""([r,x,y,more,layout])=>{const s=rehearsal.story;Object.assign(s,{room:r,light:true},JSON.parse(more));if(!s.seen.includes(r))s.seen.push(r);kisTab.store('kis-fg-story-01',JSON.stringify(s));
      S.tally.room='ks_'+r;S.tally.x=x;S.tally.y=y;if(layout)S.tally.layout=layout;save()}""",[r,x,y,more,layout])
    g.p.reload(timeout=90000); g.w(1800); g.close()
bad=[]
def want(ok,name,got=''):
    print('ok  ' if ok else 'FAIL',name,str(got)[:150],flush=True)
    if not ok: bad.append(name)
def words(g): return (g.text()+' '+g.pic()).strip()
with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port)
    pos=lambda:g.ev("[Math.round(rehearsal.world.state.x??S.tally.x),Math.round(rehearsal.world.state.y??S.tally.y)]")
    if on('store'):
        # an older save standing where the chest is now
        go(g,'store',560,490,layout=7); p=pos(); want(p[1]>530,'old save steps out from the chest',p)
        go(g,'store',1000,830)
        for id,has in (('chest','chest'),('cable','cable'),('hooks','hooks'),('curtain','curtain'),('store_grille','yellow handle')):
            g.spot(id); t=words(g); want(has in t,'store '+id,t); print('   at',pos()); g.close()
        g.shot('store')
    if on('dock'):
        go(g,'dock',1000,740)
        for id in ('rescue_monitor','earth','jo','cap','locker'):
            g.spot(id); t=words(g); want(len(t)>10,'dock '+id,t); g.close()
    if on('shield'):
        go(g,'shield',1000,830)
        for id in ('battle','grid','grate','well','poster'):
            g.spot(id); t=words(g); want(len(t)>4,'shield '+id,t); g.p.keyboard.press('Escape'); g.close()
            if g.ev("!!document.querySelector('dialog[open]')"): go(g,'shield',1000,830)
    if on('tunnel'):
        go(g,'tunnel',1000,640)
        for id in ('lamp','pipe'): g.spot(id); t=words(g); want(len(t)>10,'tunnel '+id,t); g.close()
    if on('mess'):
        go(g,'mess',1000,830)
        g.spot('photo'); t=words(g); want('This photo is from another planet!' in t,'photo words',t); g.shot('photo1')
        g.choose('Rotate the photo'); t=words(g); want('looking down at an island on another planet' in t,'rotated words',t); g.shot('photo2'); g.close()
        for id in ('note','breakfast'): g.spot(id); t=words(g); want(len(t)>10,'mess '+id,t); g.close()
    want(not g.errors,'no errors',g.errors)
print('FAILED '+', '.join(bad) if bad else 'PASS')
sys.exit(bool(bad))
