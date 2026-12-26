"""Marc's save: an old three-flight trip and a newer five-flight one. Each button opens the right log; the card comes once."""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,out=sys.argv[1:3]
with sync_playwright() as pw:
    g=Play(pw,dev,out); g.close()
    g.ev("""()=>{const t=(leg,path,water)=>({leg,path,water,helped:false,result:'land'});
     const s=rehearsal.story; s.starTrip={maps:[[[5,10]],[[1,5,10],[25,1,5]],[[25,10,1,1,5],[10,1,1,25,1]]],leg:3,phase:'home',choice:null,answers:[['15'],['16',''],['','38']],help:[],tries:[t(0,0,15),t(1,0,16),t(2,1,38)],log:[0,0,1],refill:'',checks:[],filled:false};
     S.done.starmap=true;kisTab.store('kis-fg-story-01',JSON.stringify(s));save()}""")
    g.p.reload(timeout=90000); g.w(1500); g.close()
    add=lambda:g.p.locator('#gmqc-add')
    def cards():
        for _ in range(12):
            if add().is_visible():
                g.w(4300); add().tap(); g.w(1500)
            elif g.ev('READ.open'): g.close()
            else: g.w(250)
    cards()
    for r,d in (('mess','dock_mess'),('survey','mess_survey')):
        for _ in range(4):
            if g.ev('rehearsal.story.room')==r: break
            g.close(); g.spot(d); g.w(500)
    g.close(); fl=lambda t:g.p.locator('[data-flight="%s"]'%t); back=lambda:(g.p.locator('dialog[open]').get_by_role('button',name='Back to the room').tap(),g.w(800))
    g.spot('starmap'); b=g.buttons(); print('one trip',b); assert 'See my flight log' in b and not any('trip' in x for x in b)
    g.choose('Fly again'); g.w(400)
    for i in range(5):
        d=g.ev("()=>JSON.parse(JSON.stringify(rehearsal.story.starPractice))"); ways=d['maps'][d['leg']]; k=[j for j,x in enumerate(ways) if sum(x)<=40][0]
        if i==2: back(); g.spot('starmap'); b=g.buttons(); print('part way',b); assert 'See my flight log' in b and 'Continue practice' in b; g.choose('Continue practice'); g.w(300)
        if len(ways)>1: fl('choose%d'%k).first.dispatch_event('click'); g.w(200)
        for c in str(sum(ways[k])): fl('digit'+c).tap()
        fl('fly').tap()
        for _ in range(80):
            if fl('next').count(): break
            g.w(200)
        fl('next').tap(); g.w(300)
    back(); g.close(); g.spot('starmap'); b=g.buttons(); print('two trips',b); assert 'See my first trip' in b and 'See my latest trip' in b and 'See my flight log' not in b; g.shot('trips')
    g.choose('See my first trip'); g.w(300); t=g.pic(); assert '10 + 1 + 1 + 25 + 1' in t and 'Space camera' not in t; back()
    g.spot('starmap'); g.choose('See my latest trip'); g.w(300); assert 'Space camera' in g.pic(); d=g.ev("()=>JSON.parse(JSON.stringify(rehearsal.story.starPractice))"); n0=g.ev("S.cards.length")
    for c in str(sum(sum(d['maps'][i][c]) for i,c in enumerate(d['log']))): fl('digit'+c).tap()
    fl('fly').tap(); g.w(300); back(); cards(); assert g.ev("S.cards.length")==n0+1
    g.spot('starmap'); g.choose('See my first trip'); g.w(300)
    for c in '69': fl('digit'+c).tap()
    fl('fly').tap(); g.w(300); assert '69 too' in g.pic(),g.pic()[:200]; back(); g.w(800); assert g.ev("S.cards.length")==n0+1; assert not g.errors,g.errors; print('PASS')
