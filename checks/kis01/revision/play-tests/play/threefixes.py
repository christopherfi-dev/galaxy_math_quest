"""Pip's first ship, the jar that remembers, and the bar graph, by touch.
threefixes.py PORT DEV OUT pip|ship|names|jar|bars"""
import sys; sys.path.insert(0,sys.path[0])
src=open(sys.path[0]+'/bagflow.py').read(); exec(src[:src.index('\nTHE=lambda')])
HI='You noticed! Yes, that’s the first ship I ever fixed.'; Q='Is that my ship in your photo?'
WRONG='Everything! It had no lights and a hole in one wing. Everyone said it would never fly again.'
LADDER='It did! I was so excited, I forgot to put the ladder away. It’s still bent.'
HOW='It flew for years, until its parts wore out. Then Jo asked me which ship could look for Earth’s new home. I picked this one, and she picked you.'
def says(g): return g.text().replace('Pip says, “','').rstrip('”')
def tap(g,name): g.p.locator('#cardrow [data-tb]').filter(has_text=name).first.tap(); g.w(450)
def fits(g):
    """Every button is on the screen, or a swipe on the card brings it there."""
    n=g.p.locator('#cardrow [data-tb]'); 
    for i in range(n.count()):
        n.nth(i).scroll_into_view_if_needed(); b=n.nth(i).bounding_box(); w=g.p.viewport_size
        if b['x']<0 or b['y']<0 or b['x']+b['width']>w['width']+1 or b['y']+b['height']>w['height']+1 or b['height']<40: return (i,b)
    return True
def pip(g):
    go(g,'engine'); person(g); want(Q not in g.buttons(),'Pip isn’t asked about a photo the child hasn’t seen',g.buttons())
    SEEN={'examined':{'launch':['framed photo']}}
    for name,extra in (('errand',{}),('note',{'examined':{'launch':['framed photo'],'mess':['folded note']}}),('opened',{'open':True}),('card',{'open':True})):
        go(g,'engine',['pippass'] if name=='card' else [],**{**SEEN,**extra}); person(g); want(Q in g.buttons() and fits(g) is True,name+': the question is there, and every button fits',(g.buttons(),fits(g))); g.shot('pip-'+name)
        first=says(g); tap(g,Q); want(says(g)==HI,'  he says yes',says(g)); want(('Where did the number go?' in g.buttons())==bool(extra.get('open')),'  the number waits for the locker',g.buttons())
        tap(g,'Back'); want(Q in g.buttons() and 'photo' not in says(g),'  Back goes to the talk it came from, and he doesn’t greet the photo twice',(first,says(g)))
def ship(g):
    SEEN={'examined':{'launch':['framed photo']}}
    go(g,'engine',['pippass'],open=True,**SEEN); person(g); tap(g,'Give Pip the key card'); want('Now I can get my tools.' in says(g),'Pip has his card',says(g)); g.close(); again(g); person(g); want('Your ship needs an engine.' in says(g),'the engine is for the child’s ship',says(g)); want(Q in g.buttons() and fits(g) is True,'the main talk has it too',(g.buttons(),fits(g))); g.shot('pip-main'); want(len(g.buttons())==5,'  five buttons',g.buttons()); tap(g,'What lights up'); want('What about the pipes?' in g.buttons(),'  and the pipes are one touch further',g.buttons()); tap(g,'Ask another question')
    named=g.ev('S.ship'); tap(g,Q); g.shot('pip-yes'); want(g.buttons()[:-1]==['What was wrong with it?','How did I get it?','Where did the number go?','Back'],'three things to ask',g.buttons())
    tap(g,'What was wrong'); want(says(g)==WRONG and g.buttons()[0]=='But it did!' and 'What was wrong with it?' not in g.buttons() and fits(g) is True,'what was wrong',(says(g),g.buttons())); g.shot('pip-wrong')
    tap(g,'But it did!'); want(says(g)==LADDER,'the ladder',says(g)); g.shot('pip-ladder')
    tap(g,'How did I get it?'); g.shot('pip-how'); one=g.text().split('\n')[0]; want('1 of 2' in g.text(),'  a long answer comes on two cards',g.text()); g.p.locator('#cardok').tap(); g.w(450); g.shot('pip-how2'); want('Jo asked me' in g.text() and 'she picked you' in g.text() and one.endswith('wore out.'),'  Jo and “she” are on the same card',(one,g.text()))
    both=(one+' '+g.text().split('\n')[0]).replace('Pip says, “','').rstrip('”'); want(both==HOW and fits(g) is True,'how the child got it',both)
    tap(g,'Where did the number'); want(says(g)=='I painted over it, so you could choose a name.'+(f' {named}. I like it!' if named else ''),'the number and the child’s own name for the ship',(named,says(g))); g.shot('pip-number')
    want(g.buttons()[:-1]==['Back'],'nothing is asked twice',g.buttons()); tap(g,'Back'); want(Q not in g.buttons() and len(g.buttons())==5,'and back to Pip, with the whole story told',g.buttons()); g.close(); person(g); want(Q in g.buttons(),'  a child can ask again on the next visit',g.buttons())
def names(g):
    go(g,'engine',open=True,examined={'launch':['framed photo']}); named=g.ev('S.ship')
    for nm,end in (('Zoom!',' Zoom. I like it!'),('',''),('A&B <3',' A&B <3. I like it!')):
        g.ev("n=>{S.ship=n;save()}",nm); again(g); person(g); tap(g,Q); tap(g,'Where did the number'); want(says(g).endswith('so you could choose a name.'+end),f'a ship called “{nm}”',says(g))
    g.ev("n=>{S.ship=n;save()}",named)
def jar(g):
    base={'kisQuestion':'water','kisSalVisit':True,'tilted':True}
    go(g,'survey',kisQuestion='water'); g.spot('sample'); want('What happens when you tilt it?' in g.text() and g.buttons()[0]=='Tilt the jar','a first visit still starts with the tilt',(g.text(),g.buttons())); g.close()
    d={'need':['cool','blue'],'log':['shake','cool','blue','cool+blue'],'part':'steady','groups':[4,6,8,10],'misses':0,'shown':0,'sent':0}
    def visit(label,d,**more):
        go(g,'survey',jarTest=d,**{**base,**more}); g.shot('jar-room-'+label); g.spot('sample'); want(g.text()=='The dots in Sal’s jar are blinking again. They’re waiting for you!' and g.buttons()[0]=='Watch the dots' and 'Tilt the jar' not in g.buttons(),label+': the dots are waiting',(g.text(),g.buttons())); g.shot('jar-'+label)
    visit('first',d); tap(g,'Ask Sal'); want('Watch the dots' in g.buttons() and 'Tilt the jar' not in g.buttons(),'  the same after asking Sal',g.buttons()); tap(g,'Back'); tap(g,'Watch the dots')
    say=lambda:g.p.locator('.jxSay').inner_text(); g.w(300); want('blinking together' in say(),'  one touch and they blink',say()); g.p.locator('.jx').get_by_role('button',name='Flash the lamp',exact=True).wait_for(timeout=30000)
    marks=g.ev("[...document.querySelectorAll('.jxRow:not(.you)')].map(r=>r.querySelectorAll('i').length)"); now=g.ev('rehearsal.story.jarTest'); want(marks==now['groups'][:-1],'  every blink has its mark',(marks,now['groups'])); g.shot('jar-answer')
    for _ in range(now['groups'][-1]): g.p.locator('.jx').get_by_role('button',name='Flash the lamp',exact=True).tap()
    g.p.locator('.jx').get_by_role('button',name='Send',exact=True).tap(); g.p.locator('.jx').get_by_role('button',name='Watch the new pattern').wait_for(timeout=15000); d=g.ev('rehearsal.story.jarTest'); want(d['part']=='growing','the first answer is right',d)
    visit('second',d); visit('with-a-note',d,report='Are there trees?')
    done={**d,'part':'done','groups':None}; go(g,'survey',jarTest=done,**base); g.spot('sample'); want('Rainbow colors' in g.text() and g.buttons()[0]=='Tilt the jar','after both patterns it is as it was',(g.text(),g.buttons()))
def bars(g):
    go(g,'engine',metPip=True); g.spot('species'); g.w(300)
    g.choose('Scan pipes'); g.w(300)
    want('Tap the line you want.' in g.p.locator('.heatNote').inner_text(),'the words match',g.p.locator('.heatNote').inner_text()); D=lambda:g.ev('rehearsal.story.heat') or {}
    val=lambda i:g.ev("i=>document.querySelectorAll('.heatCol')[i].querySelectorAll('.level.filled').length",i)
    def line(i,k,off=0):
        """Touch the line for k in column i, some pixels above (-) or below (+) it."""
        g.p.locator('.heatChart').scroll_into_view_if_needed(); b=g.p.locator('.heatCol').nth(i).bounding_box(); t=g.p.locator('.heatCol .level').first.bounding_box()['height']; y=b['y']+t*(8-k)+off; g.p.touchscreen.tap(b['x']+b['width']/2,y); g.w(120); return t
    cell=line(0,3); want(val(0)==3,'a touch on the 3 line makes 3',val(0)); g.shot('bars-3'); line(0,3); want(val(0)==3,'a second touch there keeps 3',val(0))
    near=round(cell*.4); miss=[(k,o,val(1)) for k in range(1,9) for o in (0,-near if k<8 else -8,near) if (line(1,k,o),val(1))[1]!=k]; want(not miss,f'every line, and {near} pixels above and below it ({round(cell)} between lines)',miss)
    line(1,0,-3); want(val(1)==0,'the bottom line empties the bar',val(1)); g.p.locator('.heatDesk [data-action=help]').tap(); g.w(150); want('The bar goes to the line you tap. Tap a lower line to make it shorter.' in g.p.locator('.heatNote').inner_text(),'Help says the same'); g.shot('bars-help'); g.p.locator('.heatDesk [data-action=help]').tap()
    g.p.locator('[data-action=bar18]').focus(); g.p.keyboard.press('Enter'); g.w(100); want(val(2)==3,'a keyboard still works',val(2))
    n=g.ev("[...document.querySelectorAll('.hotRack .rail')].map(r=>r.querySelectorAll('.spot').length)")
    for i,k in enumerate(n): line(i,k)
    want([val(i) for i in range(4)]==n,'count the spots, touch those lines, and the bars match',n); g.p.locator('[data-action=check]').tap(); g.w(300); want('Which pipe needs the most water' in g.p.locator('.heatQuestion').inner_text(),'and the check says yes',g.p.locator('.heatQuestion').inner_text())
with sync_playwright() as pw:
    g=Play(pw,dev,out,port); g.close(); {'pip':pip,'ship':ship,'names':names,'jar':jar,'bars':bars}[part](g); want(not g.errors,'no errors',g.errors) if hasattr(g,'errors') else 0; g.b.close()
print('PASS' if not bad else 'FAILED '+', '.join(bad)); sys.exit(bool(bad))
